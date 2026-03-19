import { Injectable, NestMiddleware } from '@nestjs/common';
import { DefaultCallbackUrl } from '../constants';

@Injectable()
export class callbackUrlMiddleware implements NestMiddleware {
  use(req: any, res: any, next: any) {
    if (!req.query.callbackUrl) {
      Object.defineProperty(req, 'query', {
        value: Object.freeze({ ...req.query, callbackUrl: DefaultCallbackUrl }),
        writable: false,
        configurable: true,
        enumerable: true,
      });
    }
    next();
  }
}
