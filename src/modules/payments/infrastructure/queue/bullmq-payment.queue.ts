import { Queue } from 'bullmq';
import { Inject, Injectable } from '@nestjs/common';
import { type ILogger, LOGGER_TOKEN } from '@/shared/logger';
import { IPaymentExpiryQueue } from '../../application/ports';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';
import { EXPIRE_PAYMENT_JOB, PAYMENT_QUEUE } from './queue-provider';
import { LOG_CONTEXT } from '@/shared/constants/log-context.constants';

export interface IExpirePaymentJobData {
  paymentId: string;
}

@Injectable()
export class BullMQPaymentQueue implements IPaymentExpiryQueue {
  constructor(
    @Inject(LOGGER_TOKEN) private readonly _logger: ILogger,
    @Inject(PAYMENT_QUEUE) private readonly _paymentQueue: Queue,
  ) {}

  async scheduleExpiry(paymentId: string, expiresAt: Date): Promise<void> {
    const data: IExpirePaymentJobData = { paymentId };

    await this._paymentQueue.add(EXPIRE_PAYMENT_JOB, data, {
      delay: Math.max(expiresAt.getTime() - Date.now(), 0),
      jobId: this.jobId(paymentId),
      // Retried if Razorpay or Stripe can't be reached for the status check.
      attempts: 5,
      backoff: { type: 'exponential', delay: 60 * 1000 },
      removeOnComplete: true,
    });

    this._logger.log({
      event: LOG_EVENTS.PAYMENT_EXPIRY_ADDED_TO_QUEUE,
      context: LOG_CONTEXT.BULL_MQ_PAYMENT_QUEUE,
      paymentId,
      expiresAt,
    });
  }

  /** Best effort: if the job still runs, it sees SUCCESS and does nothing. */
  async cancelExpiry(paymentId: string): Promise<void> {
    try {
      const job = await this._paymentQueue.getJob(this.jobId(paymentId));
      if (!job) return;

      await job.remove();

      this._logger.log({
        event: LOG_EVENTS.PAYMENT_EXPIRY_REMOVED_FROM_QUEUE,
        context: LOG_CONTEXT.BULL_MQ_PAYMENT_QUEUE,
        paymentId,
      });
    } catch (error) {
      // For example the job is running right now and is locked.
      this._logger.warn({
        event: LOG_EVENTS.PAYMENT_EXPIRY_REMOVE_FAILED,
        context: LOG_CONTEXT.BULL_MQ_PAYMENT_QUEUE,
        paymentId,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  private jobId(paymentId: string): string {
    return `expire-${paymentId}`;
  }
}
