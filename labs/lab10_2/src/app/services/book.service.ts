import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
export interface Book {
  id: string;
  title: string;
  author: Author;
  description: string;
}

export interface Author {
  firstName: string;
  lastName: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private booksKey = "books"
  private booksList: Book[] = [];

  constructor() {
    this.loadBooks()
  }

  get books() {
    return this.booksList
  }

  private saveBooks(): void {
    localStorage.setItem(this.booksKey, JSON.stringify(this.booksList))
  }

  addBook(book: Book) {
    const newBook: Book = {
      id: Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
      title: book.title,
      description: book.description,
      author: book.author
    }
    this.booksList.push(newBook)
    this.saveBooks()
  }

  getBookById(id: string): Observable<Book | undefined> {
    const book = this.booksList.find(book => book.id === id);
    return of(book);  // Używamy 'of' do stworzenia Observable, który emituje wynik synchronizowany
  }

  deleteBook(id: string) {
    this.booksList = this.booksList.filter(book => book.id !== id)
    this.saveBooks()
  }

  private loadBooks(): void {
    const books = localStorage.getItem(this.booksKey)
    if (books) {
      this.booksList = JSON.parse(books)
    }
  }

  updateBook(id: string, updatedBook: Book) {
    const newBook: Book = {
      id: id,
      title: updatedBook.title,
      description: updatedBook.description,
      author: updatedBook.author
    }
    const books = this.booksList;
    const index = books.findIndex((b) => b.id === id);
    if (index !== -1) {
      books[index] = newBook
      this.saveBooks()
    }
  }
}
