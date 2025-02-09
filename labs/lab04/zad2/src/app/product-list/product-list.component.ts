import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { Product } from "../app.component";

@Component({
  selector: "app-product-list",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./product-list.component.html",
  styleUrl: "./product-list.component.scss",
})
export class ProductListComponent {
  @Input() products: Product[] = []; // wartość z rodzica
  @Output() removeSingleProduct = new EventEmitter<Product>(); // przekazujemy do rodzica produkt
  @Output() removeSelectedProducts = new EventEmitter<void>(); // przekazujemy do rodzica nic

  selectProduct(product: Product) {
    product.isSelected = !product.isSelected;
  }

  handleRemove(product: Product) {
    this.removeSingleProduct.emit(product);
  }

  handleRemoveSelected() {
    this.removeSelectedProducts.emit();
  }
}
