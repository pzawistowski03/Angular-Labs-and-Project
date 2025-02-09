import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
// import { authResolver } from './resolve/auth.resolver';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';
import { MainComponent } from './shared/components/main/main.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { postResolver } from './resolve/post/post.resolver';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    canActivate: [guestGuard],
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestGuard],
  },
  {
    path: 'signup',
    component: SignupComponent,
    canActivate: [guestGuard],
  },
  {
    path: '',
    component: MainComponent,
    // resolve: {
    //   authResolver,
    // },
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      {
        path: 'posts',
        loadChildren: () =>
          import('./routes/post.routes').then((r) => r.POST_ROUTES),
      },
      {
        path: 'profile',
        component: ProfileComponent,
      },
      {
        path: '**',
        component: PageNotFoundComponent,
      },
    ],
  },
];
