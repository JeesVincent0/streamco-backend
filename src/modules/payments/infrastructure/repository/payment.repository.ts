import { Model } from 'mongoose';
import { PaymentMapper } from '../mappers';
import { Injectable } from '@nestjs/common';
import { PaymentDocument } from '../schema';
import { InjectModel } from '@nestjs/mongoose';
import { Payment } from '../../domain/entity';
import { IPaymentRepo } from '../../application/ports';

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
}
