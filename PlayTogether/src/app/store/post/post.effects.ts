import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import {
  catchError,
  exhaustMap,
  map,
  mergeMap,
  switchMap,
  tap,
} from 'rxjs/operators';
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
      switchMap(() =>
        this.postService.getAllPosts().pipe(
          map((posts) => PostActions.loadPostsSuccess({ posts })),
          catchError(() => {
            return of(
              PostActions.loadPostsFailure({
                error: 'Could not load posts',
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
      switchMap((action) =>
        this.postService.getPost(action.id).pipe(
          map((post) => PostActions.loadPostSuccess({ post })),
          catchError((error) => {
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

  public navigateToPosts$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.loadPostFailure),
        tap((action) => {
          this.toastr.error(action.error);

          this.router.navigate(['/posts']);
        })
      ),
    { dispatch: false }
  );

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

  public postFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.createPostFailure),
        tap((action) => {
          this.toastr.error(action.error);
        })
      ),
    { dispatch: false }
  );

  public createPost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.createPost),
      switchMap((action) =>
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

  public updatePostSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.updatePostSuccess),
        tap((action) => {
          this.toastr.success('Successfully updated');

          this.router.navigate([`/posts/${action.post.id}`]);
        })
      ),
    { dispatch: false }
  );

  public updatePost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.updatePost),
      switchMap((action) =>
        this.postService.updatePost(action.post, action.id).pipe(
          map((post) => {
            return PostActions.updatePostSuccess({ post });
          }),
          catchError((error) => {
            this.toastr.error(error.error.message);

            return of(
              PostActions.updatePostFailure({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );

  public deletePostSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.deletePostSuccess),
        tap(() => {
          this.toastr.success('Successfully deleted');

          return this.router.navigate(['/posts']);
        })
      ),
    { dispatch: false }
  );

  public deletePostFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.deletePostFailure),
        tap((action) => {
          this.toastr.error(action.error);
        })
      ),
    { dispatch: false }
  );

  public deletePost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.deletePost),
      switchMap((action) =>
        this.postService.deletePost(action.id, action.token).pipe(
          map(() => PostActions.deletePostSuccess()),
          catchError((error) =>
            of(
              PostActions.deletePostFailure({
                error: error.error.message as string,
              })
            )
          )
        )
      )
    )
  );
}
