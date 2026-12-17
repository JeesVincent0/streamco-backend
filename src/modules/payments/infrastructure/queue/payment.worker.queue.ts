import Redis from 'ioredis';
import { Job, Worker } from 'bullmq';
import { type ILogger, LOGGER_TOKEN } from '@/shared/logger';
import { IExpirePaymentJobData } from './bullmq-payment.queue';
import { type IExpirePaymentUsecase } from '../../application/ports';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';
import { LOG_CONTEXT } from '@/shared/constants/log-context.constants';
import { EXPIRE_PAYMENT_USE_CASE_TOKEN } from '../../application/tokens';
import { REDIS_CLIENT } from '@/shared/infrastructure/cache/redis.provider';
import { EXPIRE_PAYMENT_JOB, PAYMENT_QUEUE_NAME } from './queue-provider';
import {
  Inject,
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

@Injectable()
export class PaymentQueueWorker implements OnModuleInit, OnModuleDestroy {
  private _worker?: Worker;

  constructor(
    @Inject(REDIS_CLIENT) private readonly _redis: Redis,
    @Inject(LOGGER_TOKEN) private readonly _logger: ILogger,
    @Inject(EXPIRE_PAYMENT_USE_CASE_TOKEN)
    private readonly _expirePayment: IExpirePaymentUsecase,
  ) {}

  onModuleInit() {
    this._worker = new Worker(
      PAYMENT_QUEUE_NAME,
      async (job: Job) => {
        if (job.name === EXPIRE_PAYMENT_JOB) {
          const { paymentId } = job.data as IExpirePaymentJobData;
          await this._expirePayment.execute({ paymentId });
        }
      },
      {
        connection: this._redis,
        concurrency: 5,
      },
    );

    this._worker.on('failed', (job, error) => {
      this._logger.error({
        event: LOG_EVENTS.PAYMENT_QUEUE_JOB_FAILED,
        context: LOG_CONTEXT.PAYMENT_QUEUE_WORKER,
        jobId: job?.id,
        attempt: job?.attemptsMade,
        error: error.message,
      });
    });
  }

  async onModuleDestroy() {
    await this._worker?.close();
  }
}
