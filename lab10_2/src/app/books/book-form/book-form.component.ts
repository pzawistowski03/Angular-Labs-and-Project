import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Book, BookService } from '../../services/book.service';

export interface BookForm {
  title: FormControl<string | null>;
  description: FormControl<string | null>;
  author: FormGroup<AuthorForm>;
}

interface AuthorForm {
  firstName: FormControl<string | null>;
  lastName: FormControl<string | null>;
}

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.scss'
})



export class BookFormComponent {
  constructor(
    private bookService: BookService
  ) {}

  // authorForm: FormGroup<AuthorForm> = new FormGroup<AuthorForm>({
  //   firstName: new FormControl<string | null>("", [
  //     Validators.required,
  //     Validators.minLength(2),
  //   ]),
  //   lastName: new FormControl<string | null>("", [
  //     Validators.required,
  //     Validators.minLength(2),
  //   ]),
  // }),

  // author: this.authorForm

  bookForm: FormGroup<BookForm> = new FormGroup(
    {
      title: new FormControl("", [
        Validators.required,
        Validators.minLength(3)
      ]),
      description: new FormControl("", [
        Validators.required,
      ]),
      author: new FormGroup<AuthorForm>({
        firstName: new FormControl<string | null>("", [
          Validators.required,
          Validators.minLength(2),
        ]),
        lastName: new FormControl<string | null>("", [
          Validators.required,
          Validators.minLength(2),
        ]),
      }),
    }
  )

  saveForm(): void {
    this.bookService.addBook(this.bookForm.value as Book)
  }

  check(): void {
    console.log(this.bookForm.valid)
  }
}
