import { Module } from '@nestjs/common';
import { ledgerProviders } from './providers';
import { MongooseModule } from '@nestjs/mongoose';
import {
  LedgerEntrySchema,
  LedgerAccountSchema,
  LedgerTransactionSchema,
} from './infrastructure/schema';
import {
  POST_LEDGER_TRANSACTION_USE_CASE_TOKEN,
  GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN,
  GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN,
} from './application/tokens';
import { WALLET_TOP_UP_LEDGER_PORT_TOKEN } from '../payments/application/tokens';

/**
 * Double-entry ledger: accounts, transactions and entries.
 * No HTTP endpoints; other modules use the exported use cases.
 */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'LedgerAccount', schema: LedgerAccountSchema },
      { name: 'LedgerTransaction', schema: LedgerTransactionSchema },
      { name: 'LedgerEntry', schema: LedgerEntrySchema },
    ]),
  ],
  providers: [...ledgerProviders],
  exports: [
    WALLET_TOP_UP_LEDGER_PORT_TOKEN,
    POST_LEDGER_TRANSACTION_USE_CASE_TOKEN,
    GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN,
    GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN,
  ],
})
export class LedgerModule {}
