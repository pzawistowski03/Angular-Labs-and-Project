  import { Component, EventEmitter, Output } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { AlertComponent } from '../alert/alert.component';
import { ProductListComponent } from '../product-list/product-list.component';

  @Component({
    selector: 'app-product-form',
    standalone: true,
    imports: [FormsModule, AlertComponent, ProductListComponent],
    templateUrl: './product-form.component.html',
    styleUrl: './product-form.component.scss'
  })
  export class ProductFormComponent {
        products: { name: string; purchased: boolean }[] = [];
        newProduct: string = '';
        error: string | null = null;
        @Output() productAdded = new EventEmitter<string>();

        addProduct() {
          if (!this.newProduct.trim()) {
            this.error = 'Produkt nie może być pusty!';
            return;
          }
      
          if (this.products.some(product => product.name === this.newProduct)) {
            this.error = 'Produkt już istnieje na liście!';
            return;
          }
      
        this.products.push({ name: this.newProduct, purchased: false });
        this.productAdded.emit(this.newProduct);
        this.newProduct = '';
        this.error = null;
        }
      
        removeItem(index: number) {
          this.products.splice(index, 1);
        }
  }
