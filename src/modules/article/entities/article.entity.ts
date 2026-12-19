import {
  BelongsToMany,
  Column,
  DataType,
  HasMany,
  Table,
} from 'sequelize-typescript';
import { BaseEntity } from '../../../database/entity/base.entity';
import { ArticleDetails } from '../../article-details/entities/article.entity';
import { Tag } from '../../tag/entities/tag.entity';
import { ArticleTag } from './article-tag.entity';

@Table({ tableName: 'articles' })
export class Article extends BaseEntity {
  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare content: string;

  @HasMany(() => ArticleDetails, { onDelete: 'CASCADE' })
  declare details: ArticleDetails[];

  @BelongsToMany(() => Tag, () => ArticleTag)
  declare tags: Tag[];
}
