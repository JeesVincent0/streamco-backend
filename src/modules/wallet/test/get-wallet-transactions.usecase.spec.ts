import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { describe, expect, it } from '@jest/globals';
import { IGetWalletTransactionsInput } from '../application/inputs';
import { GetWalletTransactionsUsecase } from '../application/usecase';
import { GetWalletTransactionsDto } from '../presentation/dto';
import { InMemoryLedger } from '@/modules/ledger/test/in-memory-ledger';
import { silentLogger } from '@/modules/ledger/test/ledger-test-helpers';
import {
  SYSTEM_LEDGER_ACCOUNT_CODE,
  userWalletAccountCode,
} from '@/modules/ledger/domain/constants';
import {
  LedgerEntryDirection,
  LedgerTransactionType,
} from '@/modules/ledger/domain/enums';
import {
  RecordWalletTopUpUsecase,
  PostLedgerTransactionUsecase,
  GetLedgerAccountStatementUsecase,
  EnsureSystemLedgerAccountsUsecase,
} from '@/modules/ledger/application/usecase';

const input: IGetWalletTransactionsInput = {
  userId: 'user-1',
  page: 1,
  limit: 10,
  sortBy: 'amount',
  order: 'desc',
};

/** The real use cases on in-memory storage. */
const setup = async () => {
  const db = new InMemoryLedger();
  const logger = silentLogger();
  await new EnsureSystemLedgerAccountsUsecase(db.accountRepo, logger).execute();
  const post = new PostLedgerTransactionUsecase(
    db.accountRepo,
    db.transactionRepo,
    db.entryRepo,
    logger,
  );
  const record = new RecordWalletTopUpUsecase(db.accountRepo, post, logger);
  const topUp = (paymentId: string, amount: number, userId = 'user-1') =>
    record.execute({
      paymentId,
      userId,
      amount,
      sourceAccountCode: SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY,
    });
  const usecase = new GetWalletTransactionsUsecase(
    new GetLedgerAccountStatementUsecase(db.accountRepo, db.entryRepo),
  );
  return { db, post, topUp, usecase };
};

describe('GetWalletTransactionsUsecase', () => {
  it("returns only the user's own wallet movements", async () => {
    const { topUp, usecase } = await setup();
    const { transactionId } = await topUp('pay-1', 50000);
    await topUp('pay-2', 70000, 'user-2');

    const result = await usecase.execute(input);

    expect(result).toEqual({
      transactions: [
        {
          id: `${transactionId}:2`,
          type: LedgerTransactionType.WALLET_TOP_UP,
          direction: LedgerEntryDirection.CREDIT,
          amount: 50000,
          currency: 'INR',
          description: 'Wallet top-up',
          reference: { type: 'PAYMENT', id: 'pay-1' },
          createdAt: expect.any(Date),
        },
      ],
      pagination: { page: 1, limit: 10, totalPages: 1 },
    });
  });

  it('pages through the list', async () => {
    const { topUp, usecase } = await setup();
    await topUp('pay-1', 100);
    await topUp('pay-2', 300);
    await topUp('pay-3', 200);

    const first = await usecase.execute({ ...input, limit: 2 });
    const second = await usecase.execute({ ...input, limit: 2, page: 2 });

    expect(first.transactions.map((t) => t.amount)).toEqual([300, 200]);
    expect(second.transactions.map((t) => t.amount)).toEqual([100]);
    expect(second.pagination).toEqual({ page: 2, limit: 2, totalPages: 2 });
  });

  it('shows money going out as DEBIT and filters by direction', async () => {
    const { post, topUp, usecase } = await setup();
    await topUp('pay-1', 500);
    await post.execute({
      type: LedgerTransactionType.WALLET_TOP_UP,
      idempotencyKey: 'spend-1',
      reference: { type: 'TEST', id: 'spend-1' },
      entries: [
        {
          accountCode: userWalletAccountCode('user-1'),
          direction: LedgerEntryDirection.DEBIT,
          amount: 200,
        },
        {
          accountCode: SYSTEM_LEDGER_ACCOUNT_CODE.COMMISSION,
          direction: LedgerEntryDirection.CREDIT,
          amount: 200,
        },
      ],
    });

    const { transactions } = await usecase.execute({
      ...input,
      direction: LedgerEntryDirection.DEBIT,
    });

    expect(transactions).toHaveLength(1);
    expect(transactions[0]).toMatchObject({
      direction: LedgerEntryDirection.DEBIT,
      amount: 200,
      description: null,
    });
  });

  it('returns an empty list when the user never had a money movement', async () => {
    const { usecase } = await setup();

    await expect(usecase.execute(input)).resolves.toEqual({
      transactions: [],
      pagination: { page: 1, limit: 10, totalPages: 1 },
    });
  });
});

describe('GetWalletTransactionsDto', () => {
  const parse = (query: Record<string, string>) => {
    const dto = plainToInstance(GetWalletTransactionsDto, query);
    return { dto, errors: validateSync(dto).map((e) => e.property) };
  };

  it('applies defaults, converts numbers and ignores empty filters', () => {
    const { dto, errors } = parse({ page: '3', direction: '', type: '' });

    expect(errors).toEqual([]);
    expect(dto).toMatchObject({
      page: 3,
      limit: 10,
      sortBy: 'createdAt',
      order: 'desc',
    });
    expect(dto.direction).toBeUndefined();
    expect(dto.type).toBeUndefined();
  });

  it('rejects values outside the allowed ones', () => {
    const { errors } = parse({
      page: '0',
      limit: '101',
      sortBy: 'userId',
      order: 'up',
      direction: 'IN',
      type: 'GIFT',
    });

    expect(errors.sort()).toEqual(
      ['direction', 'limit', 'order', 'page', 'sortBy', 'type'].sort(),
    );
  });
});
