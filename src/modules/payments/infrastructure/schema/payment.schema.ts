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

  /** Razorpay order ID or Stripe PaymentIntent ID */
  @Prop({ type: String })
  gatewayOrderId?: string;

  /** Razorpay payment ID or Stripe charge ID, set when the payment succeeds */
  @Prop({ type: String })
  gatewayPaymentId?: string;

  @Prop({ type: Date, required: true })
  createdAt!: Date;

  @Prop({ type: Date, required: true })
  updatedAt!: Date;
}

export const PaymentSchema = SchemaFactory.createForClass(PaymentModel);

// Webhooks find a payment by the gateway's order ID.
PaymentSchema.index(
  { paymentGateway: 1, gatewayOrderId: 1 },
  {
    unique: true,
    partialFilterExpression: { gatewayOrderId: { $type: 'string' } },
  },
);

// Transaction history lists a user's payments, newest first.
PaymentSchema.index({ userId: 1, createdAt: -1, id: -1 });
