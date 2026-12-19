import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { Tag } from './entities/tag.entity';

@Injectable()
export class TagService {
  constructor(
    @InjectModel(Tag)
    private readonly tagModel: typeof Tag,
  ) {}

  async create(dto: CreateTagDto) {
    const exists = await this.tagModel.findOne({ where: { name: dto.name } });
    if (exists) {
      throw new ConflictException('Bunday tag allaqachon bor');
    }
    return this.tagModel.create({ ...dto });
  }

  findAll() {
    return this.tagModel.findAll({ order: [['id', 'ASC']] });
  }

  async findOne(id: number) {
    const tag = await this.tagModel.findByPk(id);
    if (!tag) {
      throw new NotFoundException(`Tag #${id} topilmadi`);
    }
    return tag;
  }

  async update(id: number, dto: UpdateTagDto) {
    const tag = await this.findOne(id);
    return tag.update({ ...dto });
  }

  async remove(id: number) {
    const tag = await this.findOne(id);
    await tag.destroy();
    return { message: `Tag #${id} o'chirildi` };
  }
}
