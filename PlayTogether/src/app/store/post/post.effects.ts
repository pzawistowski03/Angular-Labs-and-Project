import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, exhaustMap, map, mergeMap, tap } from 'rxjs/operators';
import { PostService } from '../../services/post/post.service';
import * as PostActions from './post.actions';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Injectable()
export class PostEffects {
  public constructor(
    private postService: PostService,
    private toastr: ToastrService,
    private router: Router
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
      exhaustMap((action) =>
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

  // public navigateToPosts$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(PostActions.loadPostFailure),
  //     tap((error) => {
  //       // if (error) {
  //       //   this.toastr.error(error);
  //       // }
  //     })
  //   )
  // );

  public navigateToPost$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.createPostSuccess),
        tap((action) => {
          this.toastr.success('Post added successfully');

          this.router.navigate([`/posts/${action.post.id}`]);
        })
      ),
    { dispatch: false }
  );

  public createPost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.createPost),
      exhaustMap((action) =>
        this.postService.createPost(action.post).pipe(
          map((post) => {
            return PostActions.createPostSuccess({ post });
          }),
          catchError((error) => {
            this.toastr.error(error.error.message);

            return of(
              PostActions.createPostFailure({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );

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
