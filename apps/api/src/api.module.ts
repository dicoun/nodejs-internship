import { Module } from '@nestjs/common';
import { ApiController } from './api.controller.js';
import { ApiService } from './api.service.js';
import { ConfigModule } from '@nestjs/config';
import { validate } from './env.validation.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'apps/api/.env',
      validate,
    })],
  controllers: [ApiController],
  providers: [ApiService],
})
export class ApiModule {}
