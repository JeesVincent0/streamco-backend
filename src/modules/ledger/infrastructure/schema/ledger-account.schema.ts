import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { LedgerAccountType, LedgerOwnerType } from '../../domain/enums';

export type LedgerAccountDocument = LedgerAccountModel & Document;

@Schema({ timestamps: false, collection: 'ledger_accounts' })
export class LedgerAccountModel {
  @Prop({ type: String, required: true, unique: true, index: true })
  id!: string;

  /** Unique readable key, e.g. PLATFORM:RAZORPAY. Stops duplicates. */
  @Prop({ type: String, required: true, unique: true, index: true })
  code!: string;

  @Prop({ type: String, enum: LedgerAccountType, required: true })
  type!: LedgerAccountType;

  @Prop({ type: String, enum: LedgerOwnerType, required: true })
  ownerType!: LedgerOwnerType;

  /** Empty for platform accounts */
  @Prop({ type: String })
  ownerId?: string;

  @Prop({ type: String, required: true })
  name!: string;

  @Prop({ type: String, required: true })
  currency!: string;

  @Prop({ type: Date, required: true })
  createdAt!: Date;
}

export const LedgerAccountSchema =
  SchemaFactory.createForClass(LedgerAccountModel);

LedgerAccountSchema.index({ ownerType: 1, ownerId: 1 });
