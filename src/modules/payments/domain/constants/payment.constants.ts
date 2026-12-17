/** Every amount is in paisa, so all payments use Indian rupees. */
export const PAYMENT_CURRENCY = 'INR';

/** A payment still pending after this long is checked and then cancelled. */
export const PAYMENT_EXPIRY_MS = 30 * 60 * 1000;
