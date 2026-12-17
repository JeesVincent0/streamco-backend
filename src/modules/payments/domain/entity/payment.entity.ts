import { Amount } from '../value-objects';
import { UniqueIdService } from '@/shared/domain';
import { PaymentGateway, PaymentStatus } from '../enums';
import { PAYMENT_CURRENCY, PAYMENT_EXPIRY_MS } from '../constants';
import { CreatePaymentProps, RestorePaymentProps } from '../interfaces';

export class Payment {
  private constructor(
    private _id: string,
    private _userId: string,
    private _amount: Amount,
    private _paymentGateway: PaymentGateway,
    private _status: PaymentStatus,
    private _createdAt: Date,
    private _updatedAt: Date,
    private _gatewayOrderId?: string,
    private _gatewayPaymentId?: string,
  ) {}

  public static create(data: CreatePaymentProps): Payment {
    const now = new Date();

    return new Payment(
      UniqueIdService.generate(),
      data.userId,
      data.amount,
      data.paymentGateway,
      PaymentStatus.PENDING,
      now,
      now,
    );
  }

  public static restore(data: RestorePaymentProps): Payment {
    return new Payment(
      data.id,
      data.userId,
      data.amount,
      data.paymentGateway,
      data.status,
      data.createdAt,
      data.updatedAt,
      data.gatewayOrderId,
      data.gatewayPaymentId,
    );
  }

  /** Stores the order ID that Razorpay or Stripe gave for this payment. */
  public attachGatewayOrder(gatewayOrderId: string) {
    this._gatewayOrderId = gatewayOrderId;
    this.touch();
  }

  /** Used when the gateway order could not be created at all. */
  public cancel() {
    if (this._status === PaymentStatus.PENDING) {
      this._status = PaymentStatus.CANCELLED;
      this.touch();
    }
  }

  public belongsTo(userId: string): boolean {
    return this._userId === userId;
  }

  public isPending(): boolean {
    return this._status === PaymentStatus.PENDING;
  }

  public isSuccessful(): boolean {
    return this._status === PaymentStatus.SUCCESS;
  }

  get id() {
    return this._id;
  }
  get userId() {
    return this._userId;
  }
  get amount() {
    return this._amount;
  }
  get currency() {
    return PAYMENT_CURRENCY;
  }
  get paymentGateway() {
    return this._paymentGateway;
  }
  get status() {
    return this._status;
  }
  get gatewayOrderId() {
    return this._gatewayOrderId;
  }
  get gatewayPaymentId() {
    return this._gatewayPaymentId;
  }
  get createdAt() {
    return this._createdAt;
  }
  get updatedAt() {
    return this._updatedAt;
  }
  get expiresAt() {
    return new Date(this._createdAt.getTime() + PAYMENT_EXPIRY_MS);
  }

  private touch() {
    this._updatedAt = new Date();
  }
}
