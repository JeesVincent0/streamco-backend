/* eslint-disable @typescript-eslint/unbound-method -- expect(mock.fn) is the normal Jest pattern */
import { describe, expect, it, jest } from '@jest/globals';
import { silentLogger } from './ledger-test-helpers';
import { IEnsureSystemLedgerAccountsUsecase } from '../application/ports';
import { SystemLedgerAccountsBootstrap } from '../infrastructure/bootstrap';

type Ensure = IEnsureSystemLedgerAccountsUsecase['execute'];

describe('SystemLedgerAccountsBootstrap', () => {
  it('runs the setup when the app starts', async () => {
    const execute = jest
      .fn<Ensure>()
      .mockResolvedValue({ created: [], existing: [] });
    const bootstrap = new SystemLedgerAccountsBootstrap(
      { execute },
      silentLogger(),
    );

    await bootstrap.onApplicationBootstrap();

    expect(execute).toHaveBeenCalledTimes(1);
  });

  it('logs and stops the startup when the setup fails', async () => {
    const logger = silentLogger();
    const bootstrap = new SystemLedgerAccountsBootstrap(
      { execute: jest.fn<Ensure>().mockRejectedValue(new Error('db down')) },
      logger,
    );

    await expect(bootstrap.onApplicationBootstrap()).rejects.toThrow('db down');
    expect(logger.error).toHaveBeenCalled();
  });
});
