import { Module } from '@nestjs/common';
import { paymentProviders } from './providers';
import { UserModule } from '../user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { WalletModule } from '../wallet/wallet.module';
import { LedgerModule } from '../ledger/ledger.module';
import { PaymentSchema } from './infrastructure/schema';
import { AuthSecurityModule } from '../auth-security/auth-security.module';
import {
  PaymentController,
  PaymentWebhookController,
} from './presentation/controllers';

@Module({
  imports: [
    UserModule,
    WalletModule,
    LedgerModule,
    AuthSecurityModule,
    MongooseModule.forFeature([{ name: 'Payment', schema: PaymentSchema }]),
  ],
  controllers: [PaymentController, PaymentWebhookController],
  providers: [...paymentProviders],
})
export class PaymentsModule {}
