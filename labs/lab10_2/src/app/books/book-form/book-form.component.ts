import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Book, BookService } from '../../services/book.service';
import { ActivatedRoute } from '@angular/router';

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



export class BookFormComponent implements OnInit{
  private id = "";
  constructor(
    private bookService: BookService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      const book = this.bookService.getBookById(this.id).subscribe(a => {
        if (a) {
          this.bookForm.patchValue(a);
        }
      });
    }
  }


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
    if (this.id) {
      this.bookService.updateBook(this.id, this.bookForm.value as Book)
    } else {
      this.bookService.addBook(this.bookForm.value as Book)
    }
  }
}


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