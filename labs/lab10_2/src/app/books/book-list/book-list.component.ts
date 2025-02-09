import { Component } from '@angular/core';
import { Book, BookService } from '../../services/book.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss'
})
export class BookListComponent {

  constructor(
    private bookService: BookService,
    private router: Router
  ) {}

  get books(): Book[] {
    return this.bookService.books;
  }

  deleteBook(id: string) {
    this.bookService.deleteBook(id);
  }

  editBook(id: string) {
    this.router.navigate(["/book", id, "form"])
  }
}
