import { Routes } from '@angular/router';
import { BOOK_ROUTES } from './books/books.routes';
import { INFO_ROUTES } from './info/info.routes';
import { PageNotFoundComponent } from './page-not-found/page-not-found/page-not-found.component';

const routes: Routes = [
    {
      path: 'book',
      loadChildren: () => import('./books/books.routes').then(r => r.BOOK_ROUTES),
    },
    {
      path: 'info',
      loadChildren: () => import('./info/info.routes').then(r => r.INFO_ROUTES),
    },
    { path: '', redirectTo: '/book/list', pathMatch: 'full' },
    { path: '**', component: PageNotFoundComponent },
];