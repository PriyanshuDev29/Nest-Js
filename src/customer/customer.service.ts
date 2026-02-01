import { Injectable } from '@nestjs/common';
import { Customer } from './interfaces/create_customer.interface';
import { CreateCustomerDto } from './dto/create_customer.dto';

@Injectable()
export class CustomerService {

    private customers: Customer[] = [];

    getAllCustomers(): Customer[] {             // Returning array that's why we use []
        return this.customers;
    }

    addCustomers(createCustomerDto: CreateCustomerDto): Customer {
        const newConstumer: Customer = {
            id: Date.now(),
            ...createCustomerDto
        }
        this.customers.push(newConstumer);
        return newConstumer;
    }
}
