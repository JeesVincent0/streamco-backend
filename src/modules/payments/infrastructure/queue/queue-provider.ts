import Redis from 'ioredis';
import { Queue } from 'bullmq';
import { Provider } from '@nestjs/common';
import { REDIS_CLIENT } from '@/shared/infrastructure/cache/redis.provider';

export const PAYMENT_QUEUE_NAME = 'payment-queue';
export const EXPIRE_PAYMENT_JOB = 'expire-payment';
export const PAYMENT_QUEUE = Symbol('PaymentQueue');

/** Same Redis connection as the live queue, separate queue name. */
export const paymentQueueProvider: Provider = {
  provide: PAYMENT_QUEUE,
  useFactory: (redis: Redis) => {
    return new Queue(PAYMENT_QUEUE_NAME, { connection: redis });
  },
  inject: [REDIS_CLIENT],
};
