import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthModule } from '../auth/auth.module';
import { ArticleController } from './article.controller';
import { ArticleService } from './article.service';
import { ArticleTag } from './entities/article-tag.entity';
import { Article } from './entities/article.entity';

@Module({
  imports: [SequelizeModule.forFeature([Article, ArticleTag]), AuthModule],
  controllers: [ArticleController],
  providers: [ArticleService],
})
export class ArticleModule {}
