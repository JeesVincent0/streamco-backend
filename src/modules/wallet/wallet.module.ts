import { Module } from '@nestjs/common';
import { walletProviders } from './providers';
import { UserModule } from '../user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { LedgerModule } from '../ledger/ledger.module';
import { WalletSchema } from './infrastructure/schema';
import { WalletController } from './presentation/controllers';
import { AuthSecurityModule } from '../auth-security/auth-security.module';
import { WALLET_CREDIT_PORT_TOKEN } from '../payments/application/tokens';
import { OWNER_WALLET_BALANCE_PORT_TOKEN } from '../channels/application/token';

@Module({
  imports: [
    UserModule,
    LedgerModule,
    AuthSecurityModule,
    MongooseModule.forFeature([{ name: 'Wallet', schema: WalletSchema }]),
  ],
  controllers: [WalletController],
  providers: [...walletProviders],
  exports: [WALLET_CREDIT_PORT_TOKEN, OWNER_WALLET_BALANCE_PORT_TOKEN],
})
export class WalletModule {}
