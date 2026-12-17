import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type WalletDocument = WalletModel & Document;

@Schema({ timestamps: false, collection: 'wallets' })
export class WalletModel {
  @Prop({ type: String, required: true, unique: true, index: true })
  id!: string;

  /** One wallet per user */
  @Prop({ type: String, required: true, unique: true, index: true })
  userId!: string;

  /** In paisa */
  @Prop({ type: Number, required: true, default: 0, min: 0 })
  balance!: number;

  /**
   * Payment IDs already added to the balance. The credit update only runs
   * when the payment ID is not in this list, which stops double credits.
   * Not loaded by normal reads.
   */
  @Prop({ type: [String], default: [], select: false })
  creditedPaymentIds!: string[];

  @Prop({ type: Date, required: true })
  createdAt!: Date;

  @Prop({ type: Date, required: true })
  updatedAt!: Date;
}

export const WalletSchema = SchemaFactory.createForClass(WalletModel);
