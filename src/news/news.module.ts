import { Module } from '@nestjs/common';
import { ConfigModule } from '../config/config.module';
import { NewsController } from './news.controller';

@Module({
  imports: [ConfigModule],
  controllers: [NewsController],
})
export class NewsModule {}
