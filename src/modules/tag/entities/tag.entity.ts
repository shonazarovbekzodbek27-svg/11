import { BelongsToMany, Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from '../../../database/entity/base.entity';
import { ArticleTag } from '../../article/entities/article-tag.entity';
import { Article } from '../../article/entities/article.entity';

@Table({ tableName: 'tags' })
export class Tag extends BaseEntity {
  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare name: string;

  @BelongsToMany(() => Article, () => ArticleTag)
  declare articles: Article[];
}
