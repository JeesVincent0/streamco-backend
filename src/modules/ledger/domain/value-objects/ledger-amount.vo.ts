import { LedgerRuleError } from '../errors';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';

/** A positive whole number of paisa. */
export class LedgerAmount {
  private constructor(private readonly _value: number) {}

  static create(value: number): LedgerAmount {
    if (!Number.isSafeInteger(value) || value <= 0) {
      throw new LedgerRuleError(ERROR_MESSAGES.LEDGER_AMOUNT_INVALID);
    }
    return new LedgerAmount(value);
  }

  getValue(): number {
    return this._value;
  }
}
