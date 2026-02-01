import { Body, Controller, Post } from '@nestjs/common';
import { UppercasePipe } from 'src/common/pipe/uppercase/uppercase.pipe';

@Controller('myname')
export class MynameController {
    @Post('custom')
    transformName(@Body('name', new UppercasePipe()) name: string) {        // Apply UppercasePipe to 'name' field in the request body
        return { message: `The transformed name is: ${name}` }
    }
}
