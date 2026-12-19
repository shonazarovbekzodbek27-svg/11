import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { deleteUploadedFile } from '../../common/file.util';
import { Article } from '../article/entities/article.entity';
import { CreateFileDto } from './dto/create-file.dto';
import { ArticleDetails } from './entities/article.entity';

@Injectable()
export class ArticleDetailsService {
  constructor(
    @InjectModel(ArticleDetails)
    private readonly detailsModel: typeof ArticleDetails,
    @InjectModel(Article)
    private readonly articleModel: typeof Article,
  ) {}

  async create(
    articleId: number,
    file: Express.Multer.File,
    dto: CreateFileDto,
  ) {
    if (!file) {
      throw new BadRequestException(
        'Rasm yuborilmadi (form-data, field nomi: file)',
      );
    }

    const article = await this.articleModel.findByPk(articleId);
    if (!article) {
      await deleteUploadedFile(file.filename);
      throw new NotFoundException(`Article #${articleId} topilmadi`);
    }

    return this.detailsModel.create({
      articleId,
      fileName: file.filename,
      originalName: file.originalname,
      fileUrl: `/uploads/${file.filename}`,
      mimeType: file.mimetype,
      size: file.size,
      description: dto.description,
    });
  }

  findByArticle(articleId: number) {
    return this.detailsModel.findAll({
      where: { articleId },
      order: [['id', 'ASC']],
    });
  }

  async remove(id: number) {
    const detail = await this.detailsModel.findByPk(id);
    if (!detail) {
      throw new NotFoundException(`Fayl #${id} topilmadi`);
    }
    await deleteUploadedFile(detail.fileName);
    await detail.destroy();
    return { message: `Fayl #${id} o'chirildi` };
  }
}
