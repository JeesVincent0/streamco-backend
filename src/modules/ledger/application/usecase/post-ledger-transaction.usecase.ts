import {
  ILedgerEntryRepo,
  ILedgerAccountRepo,
  ILedgerTransactionRepo,
  IPostLedgerTransactionUsecase,
} from '../ports';

import { ILogger } from '@/shared/logger';
import { LedgerResponseMapper } from '../mappers';
import { LedgerRuleError } from '../../domain/errors';
import { IPostLedgerTransactionInput } from '../inputs';
import { IPostLedgerTransactionOutput } from '../outputs';
import { LedgerAmount } from '../../domain/value-objects';
import { CreateLedgerTransactionProps } from '../../domain/interfaces';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';
import { LedgerAccount, LedgerTransaction } from '../../domain/entity';

/**
 * Records one money movement. Safe to call again with the same
 * idempotency key: a finished transaction is not written twice, and an
 * unfinished one (server crashed halfway) is completed.
 *
 * MongoDB here has no multi-document transactions, so the order matters:
 * 1. save the transaction as PENDING (unique idempotency key)
 * 2. save its entries (fixed IDs, so a repeat adds nothing)
 * 3. mark it POSTED. Balances count POSTED transactions only.
 */
export class PostLedgerTransactionUsecase implements IPostLedgerTransactionUsecase {
  constructor(
    private readonly _accountRepo: ILedgerAccountRepo,
    private readonly _transactionRepo: ILedgerTransactionRepo,
    private readonly _entryRepo: ILedgerEntryRepo,
    private readonly _logger: ILogger,
  ) {}

  async execute(
    input: IPostLedgerTransactionInput,
  ): Promise<IPostLedgerTransactionOutput> {
    const accounts = await this.loadAccounts(input);

    const props: CreateLedgerTransactionProps = {
      type: input.type,
      idempotencyKey: input.idempotencyKey,
      reference: input.reference,
      description: input.description,
      entries: input.entries.map((entry) => ({
        accountId: accounts.get(entry.accountCode)!.id,
        direction: entry.direction,
        amount: LedgerAmount.create(entry.amount),
      })),
    };

    // Checks the rules (balanced, two or more entries) before any write.
    const transaction = LedgerTransaction.create(props);

    const { value: stored, created } =
      await this._transactionRepo.createIfMissing(transaction);

    if (!created) {
      if (!stored.isSameMovementAs(transaction)) {
        throw new LedgerRuleError(ERROR_MESSAGES.LEDGER_IDEMPOTENCY_CONFLICT);
      }

      if (stored.isPosted()) {
        this._logger.log({
          event: LOG_EVENTS.LEDGER_TRANSACTION_ALREADY_POSTED,
          context: 'PostLedgerTransactionUsecase',
          transactionId: stored.id,
          idempotencyKey: input.idempotencyKey,
        });
        return LedgerResponseMapper.toPostOutput(stored, true);
      }
    }

    // A PENDING one from an earlier attempt keeps its ID, so its entries
    // get the same IDs as before and are not duplicated.
    const toPost = created
      ? transaction
      : LedgerTransaction.create(props, {
          id: stored.id,
          createdAt: stored.createdAt,
        });

    await this._entryRepo.saveMany(toPost.entries);
    await this._transactionRepo.markPosted(toPost.id);

    this._logger.log({
      event: LOG_EVENTS.LEDGER_TRANSACTION_POSTED,
      context: 'PostLedgerTransactionUsecase',
      transactionId: toPost.id,
      type: toPost.type,
      totalAmount: toPost.totalAmount,
      idempotencyKey: input.idempotencyKey,
    });

    return LedgerResponseMapper.toPostOutput(toPost, false);
  }

  /** Every account named in the entries must exist. */
  private async loadAccounts(
    input: IPostLedgerTransactionInput,
  ): Promise<Map<string, LedgerAccount>> {
    const codes = [...new Set(input.entries.map((e) => e.accountCode))];
    const found = await this._accountRepo.findByCodes(codes);
    const byCode = new Map(found.map((account) => [account.code, account]));

    const missing = codes.filter((code) => !byCode.has(code));
    if (missing.length > 0) {
      throw new LedgerRuleError(
        `${ERROR_MESSAGES.LEDGER_ACCOUNT_NOT_FOUND}: ${missing.join(', ')}`,
      );
    }

    return byCode;
  }
}
