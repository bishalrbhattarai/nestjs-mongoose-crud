import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product-dto';
import { ProductService } from './product.service';
import { UpdateProductDto } from './dto/update-product-dto';

@Controller('product')
export class ProductController {
    
    constructor(private readonly productService:ProductService){}

    @Get()
    findAll(){
        return this.productService.findAll()
    }

    @Post()
    createProduct(@Body() dto:CreateProductDto){
        return this.productService.createProduct(dto)
    }

    @Get(":id")
    getProduct(@Param("id") id:string){
        return this.productService.getProduct(id)
    }

    @Put(":id")
    updateProduct( @Param("id") id:string, @Body() dto:UpdateProductDto){
        return this.productService.updateProduct(id,dto)
    }

    @Delete(":id")
    deleteProduct(@Param("id") id:string){
        return this.productService.deleteProduct(id)
    }

}
