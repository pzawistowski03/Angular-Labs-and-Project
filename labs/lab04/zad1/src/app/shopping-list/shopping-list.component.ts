import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-shopping-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './shopping-list.component.html',
  styleUrl: './shopping-list.component.scss'
})
export class ShoppingListComponent {
      items: string[] = [];
      newItemName: string = "";

      addItem() {
        if(this.newItemName.trim()) {
          this.items.push(this.newItemName);
          this.newItemName = "";
        }
      }

      removeItem(index: number) {
        this.items.splice(index, 1);
      }
}
