import { Payment } from '../../../domain/entity';
import { IBaseRepositoryPort } from '@/shared/application/ports';

export type IPaymentRepo = IBaseRepositoryPort<Payment>;
