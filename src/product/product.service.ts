import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product-dto';
import { UpdateProductDto } from './dto/update-product-dto';
import { Product, ProductDocument } from './product.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class ProductService {

    constructor(
        @InjectModel(Product.name) private readonly model: Model<ProductDocument>
    ){}

    findAll(){
      return this.model.find()
    }

     createProduct( dto:CreateProductDto){
        return this.model.create(dto)
     }
 
     getProduct( id:string){
        return this.model.findById(id)
     }
 
     updateProduct(id:string, dto:UpdateProductDto){
        return this.model.findByIdAndUpdate(id,dto,{new:true})
     }
 
     deleteProduct( id:string){
        return this.model.findByIdAndDelete(id)
     }


}
