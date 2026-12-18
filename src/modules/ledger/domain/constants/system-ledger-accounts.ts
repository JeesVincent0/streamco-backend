import { LedgerAccountType } from '../enums';

/** Codes of the shared accounts; use these when posting a transaction. */
export const SYSTEM_LEDGER_ACCOUNT_CODE = {
  RAZORPAY: 'PLATFORM:RAZORPAY',
  STRIPE: 'PLATFORM:STRIPE',
  COMMISSION: 'PLATFORM:COMMISSION',
} as const;

export type SystemLedgerAccountCode =
  (typeof SYSTEM_LEDGER_ACCOUNT_CODE)[keyof typeof SYSTEM_LEDGER_ACCOUNT_CODE];

export interface SystemLedgerAccountDefinition {
  code: SystemLedgerAccountCode;
  type: LedgerAccountType;
  name: string;
}

/**
 * The shared accounts. There is exactly one of each in the platform.
 * They are created at startup if missing. To add one, add a line here.
 */
export const SYSTEM_LEDGER_ACCOUNTS: readonly SystemLedgerAccountDefinition[] =
  [
    {
      code: SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY,
      type: LedgerAccountType.PLATFORM_GATEWAY,
      name: 'Razorpay gateway',
    },
    {
      code: SYSTEM_LEDGER_ACCOUNT_CODE.STRIPE,
      type: LedgerAccountType.PLATFORM_GATEWAY,
      name: 'Stripe gateway',
    },
    {
      code: SYSTEM_LEDGER_ACCOUNT_CODE.COMMISSION,
      type: LedgerAccountType.PLATFORM_REVENUE,
      name: 'Streamco commission',
    },
  ];

/** Every amount is in paisa. */
export const LEDGER_CURRENCY = 'INR';
