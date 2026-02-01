import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { AuthGuard } from 'src/guards/auth/auth.guard';

@Controller('product')
export class ProductController {

    constructor(private readonly productService: ProductService) { }

    @Get()
    @UseGuards(AuthGuard)       // Protect this route with AuthGuard    
    getProducts() {
        return this.productService.getProduct();
    }

    @Get(":id")                 // Used to fetch the id dynamically from the route.
    getProductsById(@Param("id") id: string) {              // Fetches the id from the param which is string.
        return this.productService.getProductById(Number(id));          // type cast the id from string to number
    }

}
