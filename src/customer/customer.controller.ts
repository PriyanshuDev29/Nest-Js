import { Body, Controller, Get, Post } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create_customer.dto';

@Controller('customer')
export class CustomerController {

    constructor(private readonly customerService: CustomerService) { }

    @Get()
    getAllCustomers() {
        return this.customerService.getAllCustomers()
    }

    @Post()
    addCustomers(@Body() createCustomerDto: CreateCustomerDto) {
        return this.customerService.addCustomers(createCustomerDto)
    }
}
