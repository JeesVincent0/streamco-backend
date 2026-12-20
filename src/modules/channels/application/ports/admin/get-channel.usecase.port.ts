import { GetChannelInput } from '../../inputs';
import { GetChannelUseCaseOutPut } from '../../output';

export interface IGetChannelUseCase {
  execute(input: GetChannelInput): Promise<GetChannelUseCaseOutPut>;
}
