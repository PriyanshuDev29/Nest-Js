import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const request = context.switchToHttp().getRequest();      // Get the incoming request object
    const authHeader = request.headers['authorization'];      // Extract the 'authorization' header from the request sent by the user

    return authHeader === "Bearer my-secret-token";           // Allows access only if the token matches this value
  }
}
