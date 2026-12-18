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
} from './application/tokens';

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
    POST_LEDGER_TRANSACTION_USE_CASE_TOKEN,
    GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN,
  ],
})
export class LedgerModule {}
