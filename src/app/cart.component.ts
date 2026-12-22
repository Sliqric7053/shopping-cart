import { Component } from '@angular/core';
import { CartService } from './cart.service';

@Component({
  selector: 'app-cart',
  template: `
    <h2>Cart</h2>
    <p *ngIf="!cart.count">Your cart is empty.</p>
    <div class="cart-item" *ngFor="let line of cart.lines">
      <span>{{ line.product.name }} × {{ line.quantity }}</span>
      <span>{{ line.product.price * line.quantity | currency }}</span>
      <button type="button" (click)="cart.remove(line.product)"
              [attr.aria-label]="'Remove one ' + line.product.name">Remove</button>
    </div>
    <p *ngIf="cart.count" role="status">Subtotal: {{ cart.total | currency }}</p>
    <p>This demo does not place orders or collect payment.</p>
    <a routerLink="/">Continue shopping</a>
  `
})
export class CartComponent {
  constructor(public cart: CartService) {}
}
