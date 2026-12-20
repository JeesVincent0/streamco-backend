import { jest } from '@jest/globals';
import { ILogger } from '@/shared/logger';
import {
  ILedgerEntryRepo,
  ILedgerAccountRepo,
  ILedgerTransactionRepo,
} from '../application/ports';
import { LedgerAccount } from '../domain/entity';
import { SYSTEM_LEDGER_ACCOUNTS } from '../domain/constants';

export const silentLogger = (): jest.Mocked<ILogger> => ({
  log: jest.fn<ILogger['log']>(),
  warn: jest.fn<ILogger['warn']>(),
  error: jest.fn<ILogger['error']>(),
  debug: jest.fn<ILogger['debug']>(),
});

/** The three shared accounts, as if already created. */
export const systemAccounts = (): LedgerAccount[] =>
  SYSTEM_LEDGER_ACCOUNTS.map((definition) =>
    LedgerAccount.createSystem(definition),
  );

type AccountRepo = ILedgerAccountRepo;
type TransactionRepo = ILedgerTransactionRepo;
type EntryRepo = ILedgerEntryRepo;

export const mockAccountRepo = (
  accounts: LedgerAccount[] = systemAccounts(),
): jest.Mocked<AccountRepo> => ({
  findByCode: jest.fn<AccountRepo['findByCode']>((code) =>
    Promise.resolve(accounts.find((a) => a.code === code) ?? null),
  ),
  findByCodes: jest.fn<AccountRepo['findByCodes']>((codes) =>
    Promise.resolve(accounts.filter((a) => codes.includes(a.code))),
  ),
  createIfMissing: jest.fn<AccountRepo['createIfMissing']>((account) =>
    Promise.resolve({ value: account, created: true }),
  ),
});

export const mockTransactionRepo = (): jest.Mocked<TransactionRepo> => ({
  createIfMissing: jest.fn<TransactionRepo['createIfMissing']>((tx) =>
    Promise.resolve({ value: tx, created: true }),
  ),
  markPosted: jest
    .fn<TransactionRepo['markPosted']>()
    .mockResolvedValue(undefined),
});

export const mockEntryRepo = (): jest.Mocked<EntryRepo> => ({
  saveMany: jest.fn<EntryRepo['saveMany']>().mockResolvedValue(undefined),
  totalsForAccount: jest
    .fn<EntryRepo['totalsForAccount']>()
    .mockResolvedValue({ totalDebits: 0, totalCredits: 0 }),
  findStatement: jest
    .fn<EntryRepo['findStatement']>()
    .mockResolvedValue({ lines: [], total: 0 }),
});
