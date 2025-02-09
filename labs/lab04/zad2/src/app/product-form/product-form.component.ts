import { Component, EventEmitter, Output } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-product-form",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./product-form.component.html",
  styleUrl: "./product-form.component.scss",
})
export class ProductFormComponent {
  @Output() addProduct = new EventEmitter<string>(); // przekazujemy do rodzica
  @Output() showAlertMessage = new EventEmitter<string>(); // przekazujemy do rodzica
  public productName: string = "";

  handleAdd() {
    if (!this.productName) {
      this.showAlertMessage.emit("Nie można dodać pustego produktu");
      return;
    }

    this.addProduct.emit(this.productName);
    this.productName = "";
  }
}
