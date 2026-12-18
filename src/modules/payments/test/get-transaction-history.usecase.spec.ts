import { describe, expect, it } from '@jest/globals';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { PaymentGateway, PaymentStatus } from '../domain/enums';
import { IGetTransactionHistoryInput } from '../application/inputs';
import { GetTransactionHistoryUsecase } from '../application/usecase';
import { GetTransactionHistoryDto } from '../presentation/dto/get-transaction-history.dto';
import { makePayment, mockRepo } from './payment-test-helpers';

const input: IGetTransactionHistoryInput = {
  userId: 'user-1',
  page: 2,
  limit: 10,
  sortBy: 'createdAt',
  order: 'desc',
};

describe('GetTransactionHistoryUsecase', () => {
  it("returns the user's payments with pagination", async () => {
    const repo = mockRepo();
    repo.findByUser.mockResolvedValue({ payments: [makePayment()], total: 11 });

    const result = await new GetTransactionHistoryUsecase(repo).execute(input);

    expect(repo.findByUser.mock.calls).toEqual([[input]]);
    expect(result).toEqual({
      transactions: [
        {
          id: 'pay-1',
          amount: 50000,
          currency: 'INR',
          paymentGateway: PaymentGateway.RAZORPAY,
          status: PaymentStatus.PENDING,
          gatewayPaymentId: null,
          createdAt: new Date('2026-01-01T10:00:00Z'),
          updatedAt: new Date('2026-01-01T10:00:00Z'),
        },
      ],
      pagination: { page: 2, limit: 10, totalPages: 2 },
    });
  });

  it('returns an empty list and one page when there are no payments', async () => {
    const repo = mockRepo();
    repo.findByUser.mockResolvedValue({ payments: [], total: 0 });

    const result = await new GetTransactionHistoryUsecase(repo).execute(input);

    expect(result.transactions).toEqual([]);
    expect(result.pagination.totalPages).toBe(1);
  });
});

describe('GetTransactionHistoryDto', () => {
  const parse = (query: Record<string, string>) => {
    const dto = plainToInstance(GetTransactionHistoryDto, query);
    return { dto, errors: validateSync(dto).map((e) => e.property) };
  };

  it('applies defaults when the query is empty', () => {
    const { dto, errors } = parse({});

    expect(errors).toEqual([]);
    expect(dto).toMatchObject({
      page: 1,
      limit: 10,
      sortBy: 'createdAt',
      order: 'desc',
    });
  });

  it('converts numbers and ignores empty filters', () => {
    const { dto, errors } = parse({
      page: '3',
      limit: '25',
      status: '',
      paymentGateway: 'STRIPE',
    });

    expect(errors).toEqual([]);
    expect(dto).toMatchObject({ page: 3, limit: 25, paymentGateway: 'STRIPE' });
    expect(dto.status).toBeUndefined();
  });

  it('rejects values outside the allowed ones', () => {
    const { errors } = parse({
      page: '0',
      limit: '101',
      sortBy: 'userId',
      order: 'up',
      status: 'PAID',
      paymentGateway: 'PAYPAL',
    });

    expect(errors.sort()).toEqual(
      ['limit', 'order', 'page', 'paymentGateway', 'sortBy', 'status'].sort(),
    );
  });
});
