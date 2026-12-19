import { Column, DataType, ForeignKey, Model, Table } from 'sequelize-typescript';
import { Tag } from '../../tag/entities/tag.entity';
import { Article } from './article.entity';

@Table({ tableName: 'article_tags', timestamps: false })
export class ArticleTag extends Model {
  @ForeignKey(() => Article)
  @Column(DataType.INTEGER)
  declare articleId: number;

  @ForeignKey(() => Tag)
  @Column(DataType.INTEGER)
  declare tagId: number;
}
