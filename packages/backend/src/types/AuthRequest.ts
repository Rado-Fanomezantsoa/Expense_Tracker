import { Request } from "express";
import { JwtPayload } from '../middlwares/auth';

export interface AuthRequest extends Request {
  user?: { userId: string };
}
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
