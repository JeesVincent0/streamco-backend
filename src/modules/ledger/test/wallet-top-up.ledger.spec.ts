import { describe, expect, it } from '@jest/globals';
import { InMemoryLedger } from './in-memory-ledger';
import { silentLogger } from './ledger-test-helpers';
import { LedgerAccount } from '../domain/entity';
import { PaymentGateway } from '@/modules/payments/domain/enums';
import { WalletTopUpLedgerAdapter } from '../infrastructure/adapters';
import {
  LedgerOwnerType,
  LedgerAccountType,
  LedgerTransactionStatus,
} from '../domain/enums';
import {
  SYSTEM_LEDGER_ACCOUNTS,
  SYSTEM_LEDGER_ACCOUNT_CODE,
  userWalletAccountCode,
} from '../domain/constants';
import {
  RecordWalletTopUpUsecase,
  PostLedgerTransactionUsecase,
  GetLedgerAccountBalanceUsecase,
  EnsureSystemLedgerAccountsUsecase,
} from '../application/usecase';

/** The real use cases on in-memory storage, after the startup setup ran. */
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
  const adapter = new WalletTopUpLedgerAdapter(record);
  const balance = new GetLedgerAccountBalanceUsecase(
    db.accountRepo,
    db.entryRepo,
  );
  const balanceOf = async (code: string) =>
    (await balance.execute({ accountCode: code })).balance;

  return { db, adapter, balanceOf };
};

const topUp = {
  paymentId: 'pay-1',
  userId: 'user-1',
  amount: 50000,
  gateway: PaymentGateway.RAZORPAY,
};

describe('Wallet top-up in the ledger', () => {
  it('makes a user wallet account with the USER:<id>:WALLET code', () => {
    const account = LedgerAccount.createUserWallet('user-1');

    expect(account.code).toBe('USER:user-1:WALLET');
    expect(account.type).toBe(LedgerAccountType.USER_WALLET);
    expect(account.ownerType).toBe(LedgerOwnerType.USER);
    expect(account.ownerId).toBe('user-1');
  });

  it('records Razorpay out and the user wallet in, and creates the wallet account', async () => {
    const { db, adapter, balanceOf } = await setup();

    await adapter.recordTopUp(topUp);

    expect(db.accounts.size).toBe(SYSTEM_LEDGER_ACCOUNTS.length + 1);
    expect(await balanceOf(SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY)).toBe(-50000);
    expect(await balanceOf(userWalletAccountCode('user-1'))).toBe(50000);

    const [tx] = db.transactions.values();
    expect(tx.idempotencyKey).toBe('wallet-top-up:pay-1');
    expect(tx.reference).toEqual({ type: 'PAYMENT', id: 'pay-1' });
    expect(tx.status).toBe(LedgerTransactionStatus.POSTED);
    expect(db.entries.size).toBe(2);
  });

  it('uses the Stripe account for a Stripe top-up', async () => {
    const { adapter, balanceOf } = await setup();

    await adapter.recordTopUp({ ...topUp, gateway: PaymentGateway.STRIPE });

    expect(await balanceOf(SYSTEM_LEDGER_ACCOUNT_CODE.STRIPE)).toBe(-50000);
    expect(await balanceOf(SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY)).toBe(0);
  });

  it('records a payment only once when verify, the webhook and the expiry job all call it', async () => {
    const { db, adapter, balanceOf } = await setup();

    await Promise.all([
      adapter.recordTopUp(topUp),
      adapter.recordTopUp(topUp),
      adapter.recordTopUp(topUp),
    ]);

    expect(db.transactions.size).toBe(1);
    expect(db.entries.size).toBe(2);
    expect(await balanceOf(userWalletAccountCode('user-1'))).toBe(50000);
  });

  it('adds up several top-ups, reusing the same wallet account', async () => {
    const { db, adapter, balanceOf } = await setup();

    await adapter.recordTopUp(topUp);
    await adapter.recordTopUp({ ...topUp, paymentId: 'pay-2', amount: 20000 });

    expect(db.accounts.size).toBe(SYSTEM_LEDGER_ACCOUNTS.length + 1);
    expect(await balanceOf(userWalletAccountCode('user-1'))).toBe(70000);
    expect(await balanceOf(SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY)).toBe(-70000);
  });

  it('keeps the whole ledger at zero: every rupee in came from somewhere', async () => {
    const { db, adapter, balanceOf } = await setup();

    await adapter.recordTopUp(topUp);
    await adapter.recordTopUp({
      ...topUp,
      userId: 'user-2',
      paymentId: 'pay-9',
    });

    const codes = [...db.accounts.keys()];
    const balances = await Promise.all(codes.map((code) => balanceOf(code)));
    expect(balances.reduce((sum, b) => sum + b, 0)).toBe(0);
  });
});
