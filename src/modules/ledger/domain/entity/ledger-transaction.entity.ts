import {
  LedgerReference,
  CreateLedgerTransactionProps,
  RestoreLedgerTransactionProps,
} from '../interfaces';

import { LedgerRuleError } from '../errors';
import { LedgerEntry } from './ledger-entry.entity';
import { UniqueIdService } from '@/shared/domain';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import {
  LedgerEntryDirection,
  LedgerTransactionStatus,
  LedgerTransactionType,
} from '../enums';

interface TransactionIdentity {
  id: string;
  createdAt: Date;
}

/**
 * One movement of money, made of two or more entries.
 * Rule: total debits must equal total credits, or it can't be created.
 */
export class LedgerTransaction {
  private constructor(
    private _id: string,
    private _type: LedgerTransactionType,
    private _idempotencyKey: string,
    private _reference: LedgerReference,
    private _status: LedgerTransactionStatus,
    private _totalAmount: number,
    private _entries: LedgerEntry[],
    private _createdAt: Date,
    private _description?: string,
    private _postedAt?: Date,
  ) {}

  /**
   * Checks the rules and builds the transaction with its entries.
   * Pass `identity` to rebuild one that was saved before but not finished,
   * so the entries get the same IDs as the first time.
   */
  public static create(
    props: CreateLedgerTransactionProps,
    identity?: TransactionIdentity,
  ): LedgerTransaction {
    if (props.entries.length < 2) {
      throw new LedgerRuleError(ERROR_MESSAGES.LEDGER_TOO_FEW_ENTRIES);
    }

    let debits = 0;
    let credits = 0;
    for (const entry of props.entries) {
      if (entry.direction === LedgerEntryDirection.DEBIT)
        debits += entry.amount.getValue();
      else credits += entry.amount.getValue();
    }

    if (debits === 0 || debits !== credits) {
      throw new LedgerRuleError(ERROR_MESSAGES.LEDGER_TRANSACTION_NOT_BALANCED);
    }

    const id = identity?.id ?? UniqueIdService.generate();
    const createdAt = identity?.createdAt ?? new Date();

    // Entry IDs come from the transaction ID and position, so saving the
    // same transaction again never makes duplicate entries.
    const entries = props.entries.map((entry, index) =>
      LedgerEntry.restore({
        id: `${id}:${index + 1}`,
        transactionId: id,
        accountId: entry.accountId,
        direction: entry.direction,
        amount: entry.amount,
        createdAt,
      }),
    );

    return new LedgerTransaction(
      id,
      props.type,
      props.idempotencyKey,
      props.reference,
      LedgerTransactionStatus.PENDING,
      debits,
      entries,
      createdAt,
      props.description,
    );
  }

  public static restore(
    data: RestoreLedgerTransactionProps,
  ): LedgerTransaction {
    return new LedgerTransaction(
      data.id,
      data.type,
      data.idempotencyKey,
      data.reference,
      data.status,
      data.totalAmount,
      data.entries,
      data.createdAt,
      data.description,
      data.postedAt,
    );
  }

  public isPosted(): boolean {
    return this._status === LedgerTransactionStatus.POSTED;
  }

  /** True when `other` describes the same money movement as this one. */
  public isSameMovementAs(other: LedgerTransaction): boolean {
    return (
      this._type === other.type &&
      this._totalAmount === other.totalAmount &&
      this._reference.type === other.reference.type &&
      this._reference.id === other.reference.id
    );
  }

  get id() {
    return this._id;
  }
  get type() {
    return this._type;
  }
  get idempotencyKey() {
    return this._idempotencyKey;
  }
  get reference() {
    return this._reference;
  }
  get description() {
    return this._description;
  }
  get status() {
    return this._status;
  }
  /** In paisa */
  get totalAmount() {
    return this._totalAmount;
  }
  get entries(): readonly LedgerEntry[] {
    return this._entries;
  }
  get createdAt() {
    return this._createdAt;
  }
  get postedAt() {
    return this._postedAt;
  }
}
