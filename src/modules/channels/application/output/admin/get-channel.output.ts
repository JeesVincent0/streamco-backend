import { Channel } from '@/modules/channels/domain/entity';
import { CHANNEL_STATUS } from '@/modules/channels/domain/enums';

export interface GetChannelOutPut {
  bio: string;
  userId: string;
  isLive: boolean;
  createdAt: Date;
  channelId: string;
  channelName: string;
  status: CHANNEL_STATUS;
  profileImageUrl?: string | null;
  subscribersCount: number;
  backgroundBannerUrl?: string | null;
}

/** Result of the admin use case. */
export interface GetChannelUseCaseOutPut {
  channel: Channel;
  /** In paisa */
  walletBalance: number;
}

/** Admin response only. Never return it from a public channel endpoint. */
export interface GetAdminChannelOutPut extends GetChannelOutPut {
  /** The owner's wallet balance, in paisa */
  walletBalance: number;
}
