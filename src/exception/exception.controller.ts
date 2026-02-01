import { Controller, Get, Param, ParseIntPipe, UseFilters } from '@nestjs/common';
import { HttpExceptionFilter } from 'src/filters/http-exception/http-exception.filter';

@Controller('exception')
@UseFilters(HttpExceptionFilter)                // Apply the HttpExceptionFilter to handle exceptions for all routes in this controller.
export class ExceptionController {
    @Get('hello/:id')
    getHello(@Param('id', ParseIntPipe) id: number) {       // Use ParseIntPipe to automatically convert the 'id' route parameter to a number.
        return { message: `Hello, you ID is: ${id}` };
    }
}
