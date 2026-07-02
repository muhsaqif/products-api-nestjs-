import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProductsService, Product } from './products.service';

@Controller('products') // Base route: /products
export class ProductsController {
  // Dependency Injection: NestJS inject ProductsService otomatis
  constructor(private readonly productsService: ProductsService) {}

  // ── GET /products ─────────────────────────────────────
  @Get()
  findAll(): Product[] {
    return this.productsService.findAll();
  }

  // ── GET /products/available ───────────────────────────
  // PENTING: route spesifik harus di atas route param (:id)
  // agar NestJS tidak salah parse "available" sebagai ID
  @Get('available')
  findAvailable(): Product[] | { message: string } {
    const result = this.productsService.findAvailable();
    if (result.length === 0) {
      return { message: 'Tidak ada produk yang tersedia saat ini' };
    }
    return result;
  }

  // ── GET /products/category/:category ─────────────────
  @Get('category/:category')
  findByCategory(
    @Param('category') category: string,
  ): Product[] | { message: string } {
    const result = this.productsService.findByCategory(category);
    if (result.length === 0) {
      return { message: `Tidak ada produk dalam kategori "${category}"` };
    }
    return result;
  }

  // ── GET /products/:id ─────────────────────────────────
  @Get(':id')
  findOne(@Param('id') id: string): Product | { message: string } {
    const product = this.productsService.findOne(parseInt(id));
    if (!product) {
      return { message: `Produk dengan ID ${id} tidak ditemukan` };
    }
    return product;
  }

  // ── POST /products ────────────────────────────────────
  @Post()
  @HttpCode(HttpStatus.CREATED) // Response 201
  create(
    @Body() createProductDto: Omit<Product, 'id' | 'createdAt'>,
  ): Product | { message: string } {
    // Validasi manual field wajib
    const { name, price, category, stock } = createProductDto;
    if (!name || price === undefined || !category || stock === undefined) {
      return {
        message: 'Field name, price, category, dan stock wajib diisi',
      };
    }
    return this.productsService.create(createProductDto);
  }

  // ── PUT /products/:id ─────────────────────────────────
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<Omit<Product, 'id' | 'createdAt'>>,
  ): Product | { message: string } {
    const updated = this.productsService.update(parseInt(id), updateData);
    if (!updated) {
      return { message: `Produk dengan ID ${id} tidak ditemukan` };
    }
    return updated;
  }

  // ── DELETE /products/:id ──────────────────────────────
  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    const deleted = this.productsService.remove(parseInt(id));
    if (!deleted) {
      return { message: `Produk dengan ID ${id} tidak ditemukan` };
    }
    return { message: `Produk dengan ID ${id} berhasil dihapus` };
  }
}