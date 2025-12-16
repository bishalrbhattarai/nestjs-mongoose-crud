import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import {Document} from "mongoose"
@Schema({timestamps:true})
export class Product{

    @Prop()
    name:string;

    @Prop()
    price:number;

    @Prop()
    isAvailable:boolean;
}

export type ProductDocument = Product & Document;
export const ProductSchema= SchemaFactory.createForClass(Product)