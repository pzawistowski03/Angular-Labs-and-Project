import { Routes } from '@angular/router';
import { DashboardComponent } from '../pages/dashboard/dashboard.component';
import { postResolver } from '../resolve/post/post.resolver';
import { PostComponent } from '../pages/post/post/post.component';
import { selectedPostResolver } from '../resolve/selectedPost/selected-post.resolver';
import { gamesResolver } from '../resolve/games/games.resolver';
import { AddPostComponent } from '../pages/addPost/add-post/add-post.component';
import { EditPostComponent } from '../pages/edit-post/edit-post.component';
import { guestPostGuard } from '../guards/guest-post.guard';
import { postGuard } from '../guards/post.guard';

export const POST_ROUTES: Routes = [
  {
    path: '',
    component: DashboardComponent,
    resolve: {
      postResolver,
      gamesResolver,
    },
  },
  {
    path: 'form',
    component: AddPostComponent,
    resolve: {
      gamesResolver,
    },
  },
  {
    path: ':postId/form',
    component: EditPostComponent,
    resolve: {
      gamesResolver,
      selectedPostResolver,
    },
    canActivate: [guestPostGuard],
  },

  {
    path: ':postId',
    component: PostComponent,
    resolve: {
      selectedPostResolver,
    },
    canActivate: [postGuard],
  },
];
