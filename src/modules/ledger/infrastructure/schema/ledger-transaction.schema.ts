import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import {
  LedgerTransactionType,
  LedgerTransactionStatus,
} from '../../domain/enums';

export type LedgerTransactionDocument = LedgerTransactionModel & Document;

@Schema({ _id: false })
export class LedgerReferenceModel {
  @Prop({ type: String, required: true })
  type!: string;

  @Prop({ type: String, required: true })
  id!: string;
}

@Schema({ timestamps: false, collection: 'ledger_transactions' })
export class LedgerTransactionModel {
  @Prop({ type: String, required: true, unique: true, index: true })
  id!: string;

  @Prop({ type: String, enum: LedgerTransactionType, required: true })
  type!: LedgerTransactionType;

  /** One key per real-world event. Unique, so it is recorded only once. */
  @Prop({ type: String, required: true, unique: true, index: true })
  idempotencyKey!: string;

  @Prop({
    type: SchemaFactory.createForClass(LedgerReferenceModel),
    required: true,
  })
  reference!: LedgerReferenceModel;

  @Prop({ type: String })
  description?: string;

  @Prop({ type: String, enum: LedgerTransactionStatus, required: true })
  status!: LedgerTransactionStatus;

  /** Sum of debits (= sum of credits), in paisa */
  @Prop({ type: Number, required: true })
  totalAmount!: number;

  @Prop({ type: Date, required: true })
  createdAt!: Date;

  @Prop({ type: Date })
  postedAt?: Date;
}

export const LedgerTransactionSchema = SchemaFactory.createForClass(
  LedgerTransactionModel,
);

LedgerTransactionSchema.index({ 'reference.type': 1, 'reference.id': 1 });
