import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { Strategy, Profile } from 'passport-google-oauth20';
import { parseGoogleState } from '../oauth';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(private readonly configService: ConfigService) {
    const clientID = configService.get<string>('GOOGLE_CLIENT_ID');
    const clientSecret = configService.get<string>('GOOGLE_CLIENT_SECRET');
    const callbackURL = configService.get<string>('GOOGLE_REDIRECTION_URL');

    if (!clientID || !clientSecret || !callbackURL) {
      throw new Error('Google OAuth env variables missing');
    }

    super({
      clientID,
      clientSecret,
      callbackURL,
      scope: ['email', 'profile'],
      passReqToCallback: true,
    });
  }

  validate(
    req: Request,
    accessToken: string,
    refreshToken: string,
    profile: Profile,
  ) {
    // The callback guard has already checked the nonce inside this state.
    const { intent, role } = parseGoogleState(req.query.state);

    const email =
      profile.emails && profile.emails.length > 0
        ? profile.emails[0].value
        : undefined;

    if (!email) {
      throw new Error('Google email missing');
    }

    return {
      email,
      avatarUrl: profile.photos?.[0]?.value,
      googleId: profile.id,
      firstName: profile.name?.givenName,
      lastName: profile.name?.familyName,
      displayName: profile.displayName,
      intent,
      role,
    };
  }
}
