import { Model } from 'mongoose';
import { PaymentMapper } from '../mappers';
import { Injectable } from '@nestjs/common';
import { PaymentDocument } from '../schema';
import { InjectModel } from '@nestjs/mongoose';
import { Payment } from '../../domain/entity';
import { IPaymentRepo } from '../../application/ports';
import { IGetTransactionHistoryInput } from '../../application/inputs';
import { PaymentGateway, PaymentStatus } from '../../domain/enums';

@Injectable()
export class PaymentRepositoryMongooseImpl implements IPaymentRepo {
  constructor(
    @InjectModel('Payment')
    private readonly _paymentModel: Model<PaymentDocument>,
  ) {}

  async save(entity: Payment): Promise<Payment> {
    const data = PaymentMapper.toPersistence(entity);

    const doc = await this._paymentModel.findOneAndUpdate(
      { id: entity.id },
      data,
      {
        returnDocument: 'after',
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );

    return PaymentMapper.toDomain(doc);
  }

  async findById(id: string): Promise<Payment | null> {
    const doc = await this._paymentModel.findOne({ id });

    if (!doc) return null;

    return PaymentMapper.toDomain(doc);
  }

  async findByGatewayOrderId(
    gateway: PaymentGateway,
    gatewayOrderId: string,
  ): Promise<Payment | null> {
    const doc = await this._paymentModel.findOne({
      paymentGateway: gateway,
      gatewayOrderId,
    });

    if (!doc) return null;

    return PaymentMapper.toDomain(doc);
  }

  async findByUser(
    params: IGetTransactionHistoryInput,
  ): Promise<{ payments: Payment[]; total: number }> {
    const { userId, page, limit, sortBy, order, status, paymentGateway } =
      params;

    const filter = {
      userId,
      ...(status && { status }),
      ...(paymentGateway && { paymentGateway }),
    };
    const direction = order === 'asc' ? 1 : -1;

    const [docs, total] = await Promise.all([
      this._paymentModel
        .find(filter)
        // `id` breaks ties, so a payment never repeats or goes missing between pages.
        .sort({ [sortBy]: direction, id: direction })
        .skip((page - 1) * limit)
        .limit(limit),
      this._paymentModel.countDocuments(filter),
    ]);

    return { payments: docs.map((doc) => PaymentMapper.toDomain(doc)), total };
  }

  async markSucceeded(
    paymentId: string,
    gatewayPaymentId: string,
  ): Promise<boolean> {
    const result = await this._paymentModel.updateOne(
      { id: paymentId, status: { $ne: PaymentStatus.SUCCESS } },
      {
        $set: {
          status: PaymentStatus.SUCCESS,
          gatewayPaymentId,
          updatedAt: new Date(),
        },
      },
    );

    return result.modifiedCount === 1;
  }

  async markCancelledIfPending(paymentId: string): Promise<boolean> {
    const result = await this._paymentModel.updateOne(
      { id: paymentId, status: PaymentStatus.PENDING },
      { $set: { status: PaymentStatus.CANCELLED, updatedAt: new Date() } },
    );

    return result.modifiedCount === 1;
  }
}
