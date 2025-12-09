import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
    imports:[MongooseModule.forRootAsync({
        useFactory:(configService:ConfigService)=>({
            uri:configService.get<string>('DATABASE_URI'),
        }),
        inject:[ConfigService]
    })]
})
export class DatabaseModule implements OnModuleInit {

    onModuleInit(){
        console.log("Database Module Initialized and Connected")
    }
}
