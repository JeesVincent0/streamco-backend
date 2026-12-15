import { BadRequestError } from '@/shared/errors';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';

/** Money in paisa (1 INR = 100 paisa), always a positive whole number. */
export class Amount {
  private constructor(private readonly _value: number) {}

  static create(amountInPaisa: number): Amount {
    if (!Amount.isValid(amountInPaisa)) {
      throw new BadRequestError(ERROR_MESSAGES.INVALID_PAYMENT_AMOUNT);
    }
    return new Amount(amountInPaisa);
  }

  static isValid(amountInPaisa: number): boolean {
    return Number.isSafeInteger(amountInPaisa) && amountInPaisa > 0;
  }

  getValue(): number {
    return this._value;
  }
}
