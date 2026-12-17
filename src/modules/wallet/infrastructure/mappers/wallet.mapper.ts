import { WalletDocument } from '../schema';
import { Wallet } from '../../domain/entity';

export class WalletMapper {
  static toDomain(doc: WalletDocument): Wallet {
    return Wallet.restore({
      id: doc.id,
      userId: doc.userId,
      balance: doc.balance,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
