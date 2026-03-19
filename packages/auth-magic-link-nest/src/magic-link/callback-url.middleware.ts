import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { DefaultCallbackUrl } from '../constants';

@Injectable()
export class callbackUrlMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): any {
    if (!req.query.callbackUrl) {
      req.query = { ...req.query, callbackUrl: DefaultCallbackUrl };
    }
    next();
  }
}
