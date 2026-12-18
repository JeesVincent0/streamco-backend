import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { LedgerEntryDirection } from '../../domain/enums';

export type LedgerEntryDocument = LedgerEntryModel & Document;

/** Append-only: entries are inserted, never updated or deleted. */
@Schema({ timestamps: false, collection: 'ledger_entries' })
export class LedgerEntryModel {
  /** <transactionId>:<position>, fixed so a retry can't duplicate it */
  @Prop({ type: String, required: true, unique: true, index: true })
  id!: string;

  @Prop({ type: String, required: true, index: true })
  transactionId!: string;

  @Prop({ type: String, required: true })
  accountId!: string;

  @Prop({ type: String, enum: LedgerEntryDirection, required: true })
  direction!: LedgerEntryDirection;

  /** In paisa, always positive; `direction` says which way it moved */
  @Prop({ type: Number, required: true, min: 1 })
  amount!: number;

  @Prop({ type: Date, required: true })
  createdAt!: Date;
}

export const LedgerEntrySchema = SchemaFactory.createForClass(LedgerEntryModel);

// Account statements and balances: all entries of one account, in order.
LedgerEntrySchema.index({ accountId: 1, createdAt: 1 });
