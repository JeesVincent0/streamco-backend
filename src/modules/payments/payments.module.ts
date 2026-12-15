import { Module } from '@nestjs/common';
import { paymentProviders } from './providers';
import { UserModule } from '../user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { PaymentSchema } from './infrastructure/schema';
import { PaymentController } from './presentation/controllers';
import { AuthSecurityModule } from '../auth-security/auth-security.module';

@Module({
  imports: [
    UserModule,
    AuthSecurityModule,
    MongooseModule.forFeature([{ name: 'Payment', schema: PaymentSchema }]),
  ],
  controllers: [PaymentController],
  providers: [...paymentProviders],
})
export class PaymentsModule {}
