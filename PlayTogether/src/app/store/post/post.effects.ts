import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { PostService } from '../../services/post/post.service';
import * as PostActions from './post.actions';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class PostEffects {
  public constructor(
    private postService: PostService,
    private toastr: ToastrService
  ) {}

  private actions$ = inject(Actions);

  public loadPosts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.loadPosts),
      mergeMap(() =>
        this.postService.getAllPosts().pipe(
          map((posts) => PostActions.loadPostsSuccess({ posts })),
          catchError((error) => {
            this.toastr.error('Could not load posts');

            return of(
              PostActions.loadPostsFailure({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );

  public loadPost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.loadPost),
      mergeMap((action) =>
        this.postService.getPost(action.id).pipe(
          map((post) => PostActions.loadPostSuccess({ post })),
          catchError((error) => {
            this.toastr.error('Could not load posts');

            return of(
              PostActions.loadPostFailure({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );

  // public createPost$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(PostActions.createPost),
  //     mergeMap((action) =>
  //       this.postService.createPost(action.post).pipe(
  //         map((post) => PostActions.createPostSuccess({ post })),
  //         catchError((error) =>
  //           of(PostActions.createPostFailure({ error: error.message }))
  //         )
  //       )
  //     )
  //   )
  // );

  // public deletePost$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(PostActions.deletePost),
  //     mergeMap((action) =>
  //       this.postService.deletePost(action.id).pipe(
  //         map(() => PostActions.deletePostSuccess({ id: action.id })),
  //         catchError((error) =>
  //           of(PostActions.deletePostFailure({ error: error.message }))
  //         )
  //       )
  //     )
  //   )
  // );
}
