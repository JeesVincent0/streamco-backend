import { describe, expect, it } from '@jest/globals';
import { LedgerTransaction } from '../domain/entity';
import { LedgerRuleError } from '../domain/errors';
import { LedgerAmount } from '../domain/value-objects';
import {
  LedgerEntryDirection,
  LedgerTransactionStatus,
  LedgerTransactionType,
} from '../domain/enums';

const { DEBIT, CREDIT } = LedgerEntryDirection;

const props = (entries: Array<[string, LedgerEntryDirection, number]>) => ({
  type: LedgerTransactionType.WALLET_TOP_UP,
  idempotencyKey: 'wallet-top-up:pay-1',
  reference: { type: 'PAYMENT', id: 'pay-1' },
  entries: entries.map(([accountId, direction, amount]) => ({
    accountId,
    direction,
    amount: LedgerAmount.create(amount),
  })),
});

describe('LedgerTransaction.create', () => {
  it('builds a balanced transaction as PENDING with numbered entries', () => {
    const tx = LedgerTransaction.create(
      props([
        ['razorpay', DEBIT, 50000],
        ['wallet', CREDIT, 50000],
      ]),
    );

    expect(tx.status).toBe(LedgerTransactionStatus.PENDING);
    expect(tx.totalAmount).toBe(50000);
    expect(tx.entries.map((e) => e.id)).toEqual([`${tx.id}:1`, `${tx.id}:2`]);
    expect(tx.entries.every((e) => e.transactionId === tx.id)).toBe(true);
  });

  it('allows one debit split into several credits (the 90/10 split)', () => {
    const tx = LedgerTransaction.create(
      props([
        ['reserved', DEBIT, 5000],
        ['creator', CREDIT, 4500],
        ['commission', CREDIT, 500],
      ]),
    );

    expect(tx.totalAmount).toBe(5000);
  });

  it('refuses when debits and credits are not equal', () => {
    expect(() =>
      LedgerTransaction.create(
        props([
          ['razorpay', DEBIT, 50000],
          ['wallet', CREDIT, 40000],
        ]),
      ),
    ).toThrow(LedgerRuleError);
  });

  it('refuses a transaction with only credits', () => {
    expect(() =>
      LedgerTransaction.create(
        props([
          ['a', CREDIT, 100],
          ['b', CREDIT, 100],
        ]),
      ),
    ).toThrow('not balanced');
  });

  it('refuses fewer than two entries', () => {
    expect(() =>
      LedgerTransaction.create(props([['wallet', CREDIT, 100]])),
    ).toThrow('at least two entries');
  });

  it('refuses zero, negative and fractional amounts', () => {
    for (const bad of [0, -100, 10.5]) {
      expect(() => LedgerAmount.create(bad)).toThrow(LedgerRuleError);
    }
  });

  it('reuses a given ID so a retry makes the same entry IDs', () => {
    const identity = { id: 'tx-1', createdAt: new Date('2026-01-01') };
    const entries: Array<[string, LedgerEntryDirection, number]> = [
      ['razorpay', DEBIT, 100],
      ['wallet', CREDIT, 100],
    ];

    const first = LedgerTransaction.create(props(entries), identity);
    const again = LedgerTransaction.create(props(entries), identity);

    expect(again.entries.map((e) => e.id)).toEqual(
      first.entries.map((e) => e.id),
    );
    expect(first.entries[0].id).toBe('tx-1:1');
  });
});
