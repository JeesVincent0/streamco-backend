import { describe, expect, it } from '@jest/globals';
import { LedgerOwnerType } from '../domain/enums';
import { SYSTEM_LEDGER_ACCOUNT_CODE } from '../domain/constants';
import { EnsureSystemLedgerAccountsUsecase } from '../application/usecase';
import { mockAccountRepo, silentLogger } from './ledger-test-helpers';

const ALL_CODES = Object.values(SYSTEM_LEDGER_ACCOUNT_CODE);

describe('EnsureSystemLedgerAccountsUsecase', () => {
  it('creates every shared account on an empty database', async () => {
    const repo = mockAccountRepo([]);
    const usecase = new EnsureSystemLedgerAccountsUsecase(repo, silentLogger());

    const result = await usecase.execute();

    expect(result).toEqual({ created: ALL_CODES, existing: [] });
    const created = repo.createIfMissing.mock.calls.map(([a]) => a);
    expect(created.map((a) => a.code)).toEqual(ALL_CODES);
    expect(created.every((a) => a.ownerType === LedgerOwnerType.PLATFORM)).toBe(
      true,
    );
  });

  it('skips the accounts that are already there', async () => {
    const repo = mockAccountRepo([]);
    repo.createIfMissing.mockImplementation((account) =>
      Promise.resolve({
        value: account,
        created: account.code === SYSTEM_LEDGER_ACCOUNT_CODE.STRIPE,
      }),
    );
    const usecase = new EnsureSystemLedgerAccountsUsecase(repo, silentLogger());

    const result = await usecase.execute();

    expect(result.created).toEqual([SYSTEM_LEDGER_ACCOUNT_CODE.STRIPE]);
    expect(result.existing).toEqual([
      SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY,
      SYSTEM_LEDGER_ACCOUNT_CODE.COMMISSION,
    ]);
  });

  it('gives every shared account a unique code', () => {
    expect(new Set(ALL_CODES).size).toBe(ALL_CODES.length);
  });
});
