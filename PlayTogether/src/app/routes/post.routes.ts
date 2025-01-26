import { Routes } from '@angular/router';
import { DashboardComponent } from '../pages/dashboard/dashboard.component';
import { postResolver } from '../resolve/post/post.resolver';
import { PostComponent } from '../pages/post/post/post.component';
import { selectedPostResolver } from '../resolve/selectedPost/selected-post.resolver';
import { gamesResolver } from '../resolve/games/games.resolver';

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
    path: ':postId',
    component: PostComponent,
    resolve: {
      selectedPostResolver,
    },
  },
];
