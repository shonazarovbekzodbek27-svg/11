import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerOptions } from '../../common/multer.config';
import { AuthGuard } from '../auth/auth.guard';
import { ArticleDetailsService } from './article-details.service';
import { CreateFileDto } from './dto/create-file.dto';

@Controller('article-details')
export class ArticleDetailsController {
  constructor(private readonly detailsService: ArticleDetailsService) {}

  // form-data: file (rasm), description (ixtiyoriy)
  @UseGuards(AuthGuard)
  @Post(':articleId')
  @UseInterceptors(FileInterceptor('file', multerOptions))
  create(
    @Param('articleId', ParseIntPipe) articleId: number,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: CreateFileDto,
  ) {
    return this.detailsService.create(articleId, file, dto);
  }

  @Get('article/:articleId')
  findByArticle(@Param('articleId', ParseIntPipe) articleId: number) {
    return this.detailsService.findByArticle(articleId);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.detailsService.remove(id);
  }
}
