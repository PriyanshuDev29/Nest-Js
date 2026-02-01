import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';        // Import necessary types from Express

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {        // Implement the use method to handle incoming requests
    console.log(`[${req.method}] - [${req.originalUrl}]`)       // Log the HTTP method and original URL of the request
    next();                                                 // Call next() to pass control to the next middleware or route handler
  }
}


// We have to apply this middleware globally for all routes. Hence changes will be made in the app.module.ts file.
