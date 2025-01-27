import { Routes } from '@angular/router';
import { DashboardComponent } from '../pages/dashboard/dashboard.component';
import { postResolver } from '../resolve/post/post.resolver';
import { PostComponent } from '../pages/post/post/post.component';
import { selectedPostResolver } from '../resolve/selectedPost/selected-post.resolver';
import { gamesResolver } from '../resolve/games/games.resolver';
import { PageNotFoundComponent } from '../pages/page-not-found/page-not-found.component';
import { AddPostComponent } from '../pages/addPost/add-post/add-post.component';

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
  },
  // popraw, że jak nie znajdzie to żeby przekierowywało na not found
  {
    path: ':postId',
    component: PostComponent,
    resolve: {
      selectedPostResolver,
    },
  },
];
