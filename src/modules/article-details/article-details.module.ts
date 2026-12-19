import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Article } from '../article/entities/article.entity';
import { AuthModule } from '../auth/auth.module';
import { ArticleDetailsController } from './article-details.controller';
import { ArticleDetailsService } from './article-details.service';
import { ArticleDetails } from './entities/article.entity';

@Module({
  imports: [SequelizeModule.forFeature([ArticleDetails, Article]), AuthModule],
  controllers: [ArticleDetailsController],
  providers: [ArticleDetailsService],
})
export class ArticleDetailsModule {}
