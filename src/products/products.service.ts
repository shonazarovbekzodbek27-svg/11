import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import {
  CreateProductDto,
  LoginDto,
  RegisterDto,
} from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product, User } from './product.model';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product)
    private readonly productModel: typeof Product,
    @InjectModel(User)
    private readonly userModel: typeof User,
    private readonly jwtService: JwtService,
  ) {}

  // ---------- PRODUCT CRUD ----------
  create(dto: CreateProductDto) {
    return this.productModel.create({ ...dto });
  }

  findAll() {
    return this.productModel.findAll({ order: [['id', 'ASC']] });
  }

  async findOne(id: number) {
    const product = await this.productModel.findByPk(id);
    if (!product) {
      throw new NotFoundException(`Product #${id} topilmadi`);
    }
    return product;
  }

  async update(id: number, dto: UpdateProductDto) {
    const product = await this.findOne(id);
    return product.update({ ...dto });
  }

  async remove(id: number) {
    const product = await this.findOne(id);
    await product.destroy();
    return { message: `Product #${id} o'chirildi` };
  }

  // ---------- AUTH ----------
  async register(dto: RegisterDto) {
    const exists = await this.userModel.findOne({ where: { email: dto.email } });
    if (exists) {
      throw new ConflictException("Bu email allaqachon ro'yxatdan o'tgan");
    }

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await this.userModel.create({
      name: dto.name,
      email: dto.email,
      password: hashed,
    });

    return { id: user.id, name: user.name, email: user.email };
  }

  async login(dto: LoginDto) {
    const user = await this.userModel.findOne({ where: { email: dto.email } });
    if (!user) {
      throw new UnauthorizedException("Email yoki parol noto'g'ri");
    }

    const match = await bcrypt.compare(dto.password, user.password);
    if (!match) {
      throw new UnauthorizedException("Email yoki parol noto'g'ri");
    }

    const payload = { sub: user.id, email: user.email };
    return { access_token: await this.jwtService.signAsync(payload) };
  }

  async profile(id: number) {
    const user = await this.userModel.findByPk(id, {
      attributes: { exclude: ['password'] },
    });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }
    return user;
  }
}
