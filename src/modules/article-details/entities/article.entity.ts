import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Table,
} from 'sequelize-typescript';
import { BaseEntity } from '../../../database/entity/base.entity';
import { Article } from '../../article/entities/article.entity';

@Table({ tableName: 'article_details' })
export class ArticleDetails extends BaseEntity {
  @ForeignKey(() => Article)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare articleId: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare fileName: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare originalName: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare fileUrl: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare mimeType: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare size: number;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare description: string;

  @BelongsTo(() => Article, { onDelete: 'CASCADE' })
  declare article: Article;
}
