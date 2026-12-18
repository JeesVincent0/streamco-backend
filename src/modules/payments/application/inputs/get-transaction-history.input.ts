import { PaymentGateway, PaymentStatus } from '../../domain/enums';

export interface IGetTransactionHistoryInput {
  userId: string;
  page: number;
  limit: number;
  sortBy: 'createdAt' | 'amount';
  order: 'asc' | 'desc';
  status?: PaymentStatus;
  paymentGateway?: PaymentGateway;
}
