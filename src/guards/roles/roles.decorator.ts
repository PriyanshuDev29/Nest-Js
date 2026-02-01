import { SetMetadata } from "@nestjs/common";       // Helper function for attaching metadata to route handlers or controllers.

export const ROLES_KEY = 'roles';                 // Define a constant key to identify the roles metadata.

export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);     // Create a custom decorator 'Roles' that accepts a variable number of role strings and uses SetMetadata to attach these roles to the route handler or controller using the defined ROLES_KEY.