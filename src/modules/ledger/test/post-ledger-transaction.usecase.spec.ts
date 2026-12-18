/* eslint-disable @typescript-eslint/unbound-method -- expect(mock.fn) is the normal Jest pattern */
import { describe, expect, it } from '@jest/globals';
import { LedgerTransaction } from '../domain/entity';
import { LedgerRuleError } from '../domain/errors';
import { LedgerAmount } from '../domain/value-objects';
import { SYSTEM_LEDGER_ACCOUNT_CODE } from '../domain/constants';
import { PostLedgerTransactionUsecase } from '../application/usecase';
import {
  LedgerEntryDirection,
  LedgerTransactionStatus,
  LedgerTransactionType,
} from '../domain/enums';
import {
  silentLogger,
  mockEntryRepo,
  mockAccountRepo,
  mockTransactionRepo,
} from './ledger-test-helpers';

const { DEBIT, CREDIT } = LedgerEntryDirection;
const { RAZORPAY, COMMISSION, STRIPE } = SYSTEM_LEDGER_ACCOUNT_CODE;

const input = {
  type: LedgerTransactionType.WALLET_TOP_UP,
  idempotencyKey: 'wallet-top-up:pay-1',
  reference: { type: 'PAYMENT', id: 'pay-1' },
  entries: [
    { accountCode: RAZORPAY, direction: DEBIT, amount: 50000 },
    { accountCode: COMMISSION, direction: CREDIT, amount: 50000 },
  ],
};

const setup = () => {
  const accountRepo = mockAccountRepo();
  const transactionRepo = mockTransactionRepo();
  const entryRepo = mockEntryRepo();
  const usecase = new PostLedgerTransactionUsecase(
    accountRepo,
    transactionRepo,
    entryRepo,
    silentLogger(),
  );
  return { accountRepo, transactionRepo, entryRepo, usecase };
};

/** A stored copy of what `input` would create, with a fixed ID. */
const storedCopy = (status: LedgerTransactionStatus, totalAmount = 50000) => {
  const built = LedgerTransaction.create({
    ...input,
    entries: [
      {
        accountId: 'x',
        direction: DEBIT,
        amount: LedgerAmount.create(totalAmount),
      },
      {
        accountId: 'y',
        direction: CREDIT,
        amount: LedgerAmount.create(totalAmount),
      },
    ],
  });
  return LedgerTransaction.restore({
    id: 'stored-tx',
    type: built.type,
    idempotencyKey: built.idempotencyKey,
    reference: built.reference,
    status,
    totalAmount,
    entries: [],
    createdAt: new Date('2026-01-01'),
  });
};

describe('PostLedgerTransactionUsecase', () => {
  it('saves the transaction, then its entries, then marks it POSTED', async () => {
    const { accountRepo, transactionRepo, entryRepo, usecase } = setup();

    const result = await usecase.execute(input);

    const saved = entryRepo.saveMany.mock.calls[0][0];
    const razorpay = await accountRepo.findByCode(RAZORPAY);
    expect(saved).toHaveLength(2);
    expect(saved[0].accountId).toBe(razorpay?.id);
    expect(saved[0].direction).toBe(DEBIT);
    expect(transactionRepo.markPosted).toHaveBeenCalledWith(
      result.transactionId,
    );
    expect(result).toEqual({
      transactionId: result.transactionId,
      status: LedgerTransactionStatus.POSTED,
      totalAmount: 50000,
      alreadyPosted: false,
    });
  });

  it('refuses an account that does not exist, before writing anything', async () => {
    const { accountRepo, transactionRepo, entryRepo } = setup();
    accountRepo.findByCodes.mockResolvedValue([]);
    const usecase = new PostLedgerTransactionUsecase(
      accountRepo,
      transactionRepo,
      entryRepo,
      silentLogger(),
    );

    await expect(usecase.execute(input)).rejects.toThrow(
      `Ledger account not found: ${RAZORPAY}, ${COMMISSION}`,
    );
    expect(transactionRepo.createIfMissing).not.toHaveBeenCalled();
  });

  it('refuses an unbalanced transaction before writing anything', async () => {
    const { transactionRepo, usecase } = setup();

    await expect(
      usecase.execute({
        ...input,
        entries: [
          { accountCode: RAZORPAY, direction: DEBIT, amount: 500 },
          { accountCode: STRIPE, direction: CREDIT, amount: 400 },
        ],
      }),
    ).rejects.toThrow(LedgerRuleError);
    expect(transactionRepo.createIfMissing).not.toHaveBeenCalled();
  });

  it('does nothing the second time for an already POSTED key', async () => {
    const { transactionRepo, entryRepo, usecase } = setup();
    transactionRepo.createIfMissing.mockResolvedValue({
      value: storedCopy(LedgerTransactionStatus.POSTED),
      created: false,
    });

    const result = await usecase.execute(input);

    expect(result).toMatchObject({
      transactionId: 'stored-tx',
      alreadyPosted: true,
    });
    expect(entryRepo.saveMany).not.toHaveBeenCalled();
    expect(transactionRepo.markPosted).not.toHaveBeenCalled();
  });

  it('finishes a PENDING one from a crashed attempt, with the same entry IDs', async () => {
    const { transactionRepo, entryRepo, usecase } = setup();
    transactionRepo.createIfMissing.mockResolvedValue({
      value: storedCopy(LedgerTransactionStatus.PENDING),
      created: false,
    });

    const result = await usecase.execute(input);

    const saved = entryRepo.saveMany.mock.calls[0][0];
    expect(saved.map((e) => e.id)).toEqual(['stored-tx:1', 'stored-tx:2']);
    expect(transactionRepo.markPosted).toHaveBeenCalledWith('stored-tx');
    expect(result.alreadyPosted).toBe(false);
  });

  it('refuses the same key used for a different amount', async () => {
    const { transactionRepo, entryRepo, usecase } = setup();
    transactionRepo.createIfMissing.mockResolvedValue({
      value: storedCopy(LedgerTransactionStatus.POSTED, 999),
      created: false,
    });

    await expect(usecase.execute(input)).rejects.toThrow(
      'already used for a different ledger transaction',
    );
    expect(entryRepo.saveMany).not.toHaveBeenCalled();
  });
});
