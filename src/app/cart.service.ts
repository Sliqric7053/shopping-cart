import { Injectable } from '@angular/core';
import { products } from './products';

type Product = typeof products[number];
type CartLine = { product: Product; quantity: number };

@Injectable({ providedIn: 'root' })
export class CartService {
  lines: CartLine[] = [];

  add(product: Product): void {
    const line = this.lines.find(item => item.product === product);
    if (line) {
      line.quantity++;
    } else {
      this.lines.push({ product, quantity: 1 });
    }
  }

  remove(product: Product): void {
    const line = this.lines.find(item => item.product === product);
    if (!line) { return; }
    if (line.quantity > 1) {
      line.quantity--;
    } else {
      this.lines = this.lines.filter(item => item !== line);
    }
  }

  get count(): number {
    return this.lines.reduce((sum, item) => sum + item.quantity, 0);
  }

  get total(): number {
    return this.lines.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
}
