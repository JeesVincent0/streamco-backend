import { Amount } from '../value-objects';
import { UniqueIdService } from '@/shared/domain';
import { PaymentGateway, PaymentStatus } from '../enums';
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
    );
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
  get paymentGateway() {
    return this._paymentGateway;
  }
  get status() {
    return this._status;
  }
  get createdAt() {
    return this._createdAt;
  }
  get updatedAt() {
    return this._updatedAt;
  }
}
