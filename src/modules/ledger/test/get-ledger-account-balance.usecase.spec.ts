import { describe, expect, it } from '@jest/globals';
import { SYSTEM_LEDGER_ACCOUNT_CODE } from '../domain/constants';
import { GetLedgerAccountBalanceUsecase } from '../application/usecase';
import { mockAccountRepo, mockEntryRepo } from './ledger-test-helpers';

describe('GetLedgerAccountBalanceUsecase', () => {
  it('works out the balance as credits minus debits', async () => {
    const entryRepo = mockEntryRepo();
    entryRepo.totalsForAccount.mockResolvedValue({
      totalDebits: 150000,
      totalCredits: 0,
    });
    const usecase = new GetLedgerAccountBalanceUsecase(
      mockAccountRepo(),
      entryRepo,
    );

    const result = await usecase.execute({
      accountCode: SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY,
    });

    expect(result).toEqual({
      accountCode: SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY,
      accountName: 'Razorpay gateway',
      currency: 'INR',
      totalDebits: 150000,
      totalCredits: 0,
      balance: -150000,
    });
  });

  it('refuses an unknown account code', async () => {
    const usecase = new GetLedgerAccountBalanceUsecase(
      mockAccountRepo(),
      mockEntryRepo(),
    );

    await expect(usecase.execute({ accountCode: 'NOPE' })).rejects.toThrow(
      'Ledger account not found: NOPE',
    );
  });
});
