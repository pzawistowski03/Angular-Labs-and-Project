import { Component } from '@angular/core';
import { Book, BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss'
})
export class BookListComponent {

  constructor(
    private bookService: BookService
  ) {}

  get books(): Book[] {
    return this.bookService.books;
  }

  deleteBook(id: string) {
    this.bookService.deleteBook(id);
  }
}
