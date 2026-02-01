import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter<T> implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();                            // Switch to HTTP context to access request and response objects.
    const response = ctx.getResponse<Response>();               // Get the response object from the context.
    const request = ctx.getRequest<Request>();                  // Get the request object from the context.
    const status = exception.getStatus();                       // Retrieve the HTTP status code from the exception.

    response.status(status).json({
      statusCode: status,                 // Include the status code in the error response.
      timestamp: new Date().toISOString(),                // Add a timestamp to the error response.
      path: request.url,                      // Include the request URL in the error response.
      message: exception.message                    // Include the exception message in the error response.
    })
  }
}
