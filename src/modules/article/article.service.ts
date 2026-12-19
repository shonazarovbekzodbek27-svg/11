import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { deleteUploadedFile } from '../../common/file.util';
import { ArticleDetails } from '../article-details/entities/article.entity';
import { Tag } from '../tag/entities/tag.entity';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { Article } from './entities/article.entity';

@Injectable()
export class ArticleService {
  constructor(
    @InjectModel(Article)
    private readonly articleModel: typeof Article,
  ) {}

  async create(dto: CreateArticleDto) {
    const { tagIds, ...data } = dto;
    const article = await this.articleModel.create({ ...data });
    if (tagIds?.length) {
      await article.$set('tags', tagIds);
    }
    return this.findOne(article.id);
  }

  findAll() {
    return this.articleModel.findAll({
      include: [Tag, ArticleDetails],
      order: [['id', 'ASC']],
    });
  }

  async findOne(id: number) {
    const article = await this.articleModel.findByPk(id, {
      include: [Tag, ArticleDetails],
    });
    if (!article) {
      throw new NotFoundException(`Article #${id} topilmadi`);
    }
    return article;
  }

  async update(id: number, dto: UpdateArticleDto) {
    const article = await this.findOne(id);
    const { tagIds, ...data } = dto;
    await article.update({ ...data });
    if (tagIds) {
      await article.$set('tags', tagIds);
    }
    return this.findOne(id);
  }

  async remove(id: number) {
    const article = await this.findOne(id);
    for (const detail of article.details) {
      await deleteUploadedFile(detail.fileName);
    }
    await article.destroy();
    return { message: `Article #${id} o'chirildi` };
  }
}
