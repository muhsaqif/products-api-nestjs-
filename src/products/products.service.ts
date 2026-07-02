import { Injectable } from '@nestjs/common';

// Interface Product sesuai spesifikasi modul
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  isAvailable: boolean;
  createdAt: Date;
}

@Injectable()
export class ProductsService {
  // Data dummy awal — 5 produk sesuai modul
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 10000000,
      category: 'Elektronik',
      stock: 10,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 2,
      name: 'Mouse',
      price: 150000,
      category: 'Aksesoris',
      stock: 50,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 3,
      name: 'Keyboard',
      price: 300000,
      category: 'Aksesoris',
      stock: 30,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 4,
      name: 'Monitor',
      price: 2500000,
      category: 'Elektronik',
      stock: 15,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 5,
      name: 'Headset',
      price: 500000,
      category: 'Audio',
      stock: 0,
      isAvailable: false,
      createdAt: new Date(),
    },
  ];

  // ── GET semua produk ──────────────────────────────────
  findAll(): Product[] {
    return this.products;
  }

  // ── GET produk by ID ──────────────────────────────────
  findOne(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  // ── POST tambah produk baru ───────────────────────────
  create(data: Omit<Product, 'id' | 'createdAt'>): Product {
    const newProduct: Product = {
      id: this.products.length + 1,
      ...data,
      createdAt: new Date(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  // ── PUT update produk (partial update) ───────────────
  update(
    id: number,
    updateData: Partial<Omit<Product, 'id' | 'createdAt'>>,
  ): Product | undefined {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return undefined;

    this.products[index] = { ...this.products[index], ...updateData };
    return this.products[index];
  }

  // ── DELETE hapus produk ───────────────────────────────
  remove(id: number): boolean {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return false;

    this.products.splice(index, 1);
    return true;
  }

  // ── BONUS: Filter by category ─────────────────────────
  findByCategory(category: string): Product[] {
    return this.products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
  }

  // ── BONUS: Filter available (stock > 0 && isAvailable = true) ──
  findAvailable(): Product[] {
    return this.products.filter((p) => p.stock > 0 && p.isAvailable === true);
  }
}