import { Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product-dto';

@Controller('product')
export class ProductController {

    @Post()
    createPost(input: CreateProductDto) {

    }

    @Get()
    getAllProducts() {

    }

    @Get(":id")
    getProductById(id: string) {

    }

    @Delete(":id")
    deleteProductById(id: string) {

    }

    @Put(":id")
    updateProductById(id: string, input: CreateProductDto) { }


}
