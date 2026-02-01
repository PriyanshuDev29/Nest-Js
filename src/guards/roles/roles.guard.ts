import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ROLES_KEY } from './roles.decorator';
import { Role } from './roles.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) { }             // Inject the Reflector service to access metadata.
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(    // Fetch the required roles metadata for the current route handler or controller using the Reflector service and the ROLES_KEY constant.
      ROLES_KEY, [
      context.getHandler(),                     // Get roles defined at method level
      context.getClass()                        // Get roles defined at class level
    ]
    );

    if (!requiredRoles) return true;               // If no roles are defined, allow access by default.

    const request = context.switchToHttp().getRequest<{ headers: Record<string, string> }>();   // Get the incoming request object
    const userRole = request.headers['x-user-role'] as Role;                                   // Extract the user's role from a custom header 'x-user-role'
    return requiredRoles.includes(userRole);                             // Check if the user's role is included in the required roles for access.  
  }
}
