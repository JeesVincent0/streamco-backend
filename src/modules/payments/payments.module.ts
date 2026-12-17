import { Module } from '@nestjs/common';
import { paymentProviders } from './providers';
import { UserModule } from '../user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { WalletModule } from '../wallet/wallet.module';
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
    AuthSecurityModule,
    MongooseModule.forFeature([{ name: 'Payment', schema: PaymentSchema }]),
  ],
  controllers: [PaymentController, PaymentWebhookController],
  providers: [...paymentProviders],
})
export class PaymentsModule {}
