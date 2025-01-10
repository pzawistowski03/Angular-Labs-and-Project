import { Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list.component';
import { BookFormComponent } from './book-form/book-form.component';
import { BookDetailsComponent } from './book-details/book-details.component';

export const BOOK_ROUTES: Routes = [
    {
        path: "list",
        component: BookListComponent,
        title: "Book List"
    },
    {
        path: ":id/form",   
        component: BookFormComponent,
        title: "Edit book"
    },
    {
        path: "form",
        component: BookFormComponent,
        title: "From book"
    },
    {
        path: ":id/details",
        component: BookDetailsComponent,
        title: "Book Details"
    }
]