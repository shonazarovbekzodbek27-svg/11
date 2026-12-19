import {
  Body,
  CanActivate,
  Controller,
  Delete,
  ExecutionContext,
  Get,
  Injectable,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import {
  CreateProductDto,
  LoginDto,
  RegisterDto,
} from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';

interface JwtPayload {
  sub: number;
  email: string;
}

type AuthRequest = Request & { user?: JwtPayload };

// ---------- AUTH GUARD ----------
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const [type, token] = request.headers.authorization?.split(' ') ?? [];

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Token topilmadi');
    }

    try {
      request.user = await this.jwtService.verifyAsync<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Token yaroqsiz');
    }
    return true;
  }
}

// ---------- AUTH CONTROLLER ----------
@Controller('auth')
export class AuthController {
  constructor(private readonly productsService: ProductsService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.productsService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.productsService.login(dto);
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  profile(@Req() req: AuthRequest) {
    return this.productsService.profile(req.user!.sub);
  }
}

// ---------- PRODUCTS CONTROLLER ----------
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @UseGuards(AuthGuard)
  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @UseGuards(AuthGuard)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productsService.update(id, dto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.remove(id);
  }
}
