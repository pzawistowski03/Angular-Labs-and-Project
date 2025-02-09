import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { authGuard } from './guards/auth.guard';
import { authResolver } from './resolvers/auth.resolver';
export const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'profile', component: ProfileComponent, canActivate: [authGuard], resolve: {
        todo: authResolver
    } },
    { path: '', redirectTo: '/home', pathMatch: 'full' }
  ];