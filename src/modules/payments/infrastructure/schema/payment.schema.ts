import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { PaymentGateway, PaymentStatus } from '../../domain/enums';

export type PaymentDocument = PaymentModel & Document;

@Schema({ timestamps: false, collection: 'payments' })
export class PaymentModel {
  @Prop({ type: String, required: true, unique: true, index: true })
  id!: string;

  @Prop({ type: String, required: true, index: true })
  userId!: string;

  /** In paisa */
  @Prop({ type: Number, required: true })
  amount!: number;

  @Prop({ type: String, enum: PaymentGateway, required: true })
  paymentGateway!: PaymentGateway;

  @Prop({ type: String, enum: PaymentStatus, required: true })
  status!: PaymentStatus;

  @Prop({ type: Date, required: true })
  createdAt!: Date;

  @Prop({ type: Date, required: true })
  updatedAt!: Date;
}

export const PaymentSchema = SchemaFactory.createForClass(PaymentModel);
