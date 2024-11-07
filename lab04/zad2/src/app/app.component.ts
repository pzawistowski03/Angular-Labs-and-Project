import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductFormComponent } from './product-form/product-form.component';
import { ProductListComponent } from './product-list/product-list.component';
import { AlertComponent } from './alert/alert.component';

export interface Product {
  id: string;
  name: string;
  isSelected: boolean;
}

@Component({
  selector: "app-root",
  standalone: true,
  imports: [
    RouterOutlet,
    AlertComponent,
    ProductFormComponent,
    ProductListComponent,
  ],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  title = "zad2";
  public alertMessage: string = "";
  public products: Product[] = [];

  addProduct(productName: string) {
    if (this.products.some((product) => product.name === productName)) {
      // this.alertMessage = `Nie można dodać kolejnego produktu ${productName}`; 
      // które lepiej v czy ^
      this.showAlertMessage(`Nie można dodać kolejnego produktu ${productName}`)
      return;
    }
    this.products.push({
      id: Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
      name: productName,
      isSelected: false,
    });
  }
  removeSelectedProducts() {
    this.products = this.products.filter((product) => !product.isSelected);
  }

  showAlertMessage(message: string) {
    this.alertMessage = message;
  }

  removeSingleProduct(product: Product) {
    this.products = this.products.filter((obj) => obj.id !== product.id);
  }

}