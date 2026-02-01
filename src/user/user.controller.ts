import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
    @Get()
    getUsers() {
        return "Hello People! This is Priyanshu Dev"
    }
}
