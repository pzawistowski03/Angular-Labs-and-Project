import { Injectable } from '@angular/core';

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
}
