import { IsInt } from "class-validator";
import { IsString } from "class-validator";

export class CreateCustomerDto {
    @IsString()         // Validation decorator which validates that the property is a string
    name: string;
    @IsInt()            // Validation decorator which validates that the property is an integer
    age: number;
}