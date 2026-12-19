import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthModule } from '../auth/auth.module';
import { Tag } from './entities/tag.entity';
import { TagController } from './tag.controller';
import { TagService } from './tag.service';

@Module({
  imports: [SequelizeModule.forFeature([Tag]), AuthModule],
  controllers: [TagController],
  providers: [TagService],
})
export class TagModule {}
