import { Request } from 'express';

export interface JwtPayload {
  sub: string;
  email?: string;
  preferred_username?: string;
  realm_access?: {
    roles: string[];
  };
}

export interface RequestWithUser extends Request {
  user: JwtPayload;
}
