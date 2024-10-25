import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  @Input() products: { name: string; purchased: boolean }[] = [];

  togglePurchased(product: { name: string; purchased: boolean }) {
    product.purchased = !product.purchased;
  }
}
