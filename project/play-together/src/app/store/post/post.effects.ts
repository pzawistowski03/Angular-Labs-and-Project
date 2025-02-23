import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Observable, of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { PostService } from '../../services/post/post.service';
import * as PostActions from './post.actions';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import {
  extractErrorCode,
  toErrorKey,
  toErrorParams,
} from '../../i18n/error-keys';
import { MessageParams } from '../../shared/validators/validation-messages';

@Injectable()
export class PostEffects {
  public constructor(
    private postService: PostService,
    private toastr: ToastrService,
    private router: Router,
    private translate: TranslateService
  ) {}

  private actions$ = inject(Actions);

  public loadPosts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.loadPosts),
      switchMap((action) =>
        this.postService.getPosts(action.query).pipe(
          map((page) => PostActions.loadPostsSuccess({ page })),
          catchError((error: unknown) =>
            of(PostActions.loadPostsFailure({ error: extractErrorCode(error) }))
          )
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
          catchError((error: unknown) =>
            of(PostActions.loadPostFailure({ error: extractErrorCode(error) }))
          )
        )
      )
    )
  );

  public createPost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.createPost),
      switchMap((action) =>
        this.postService.createPost(action.post).pipe(
          map((post) => PostActions.createPostSuccess({ post })),
          catchError((error: unknown) =>
            of(
              PostActions.createPostFailure({ error: extractErrorCode(error) })
            )
          )
        )
      )
    )
  );

  public updatePost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.updatePost),
      switchMap((action) =>
        this.postService.updatePost(action.post, action.id).pipe(
          map((post) => PostActions.updatePostSuccess({ post })),
          catchError((error: unknown) =>
            of(
              PostActions.updatePostFailure({ error: extractErrorCode(error) })
            )
          )
        )
      )
    )
  );

  public deletePost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostActions.deletePost),
      switchMap((action) =>
        this.postService.deletePost(action.id).pipe(
          map(() => PostActions.deletePostSuccess()),
          catchError((error: unknown) =>
            of(
              PostActions.deletePostFailure({ error: extractErrorCode(error) })
            )
          )
        )
      )
    )
  );

  public createPostSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.createPostSuccess),
        switchMap((action) =>
          this.showToast('posts.createSuccess', 'success').pipe(
            tap(() => this.router.navigate([`/posts/${action.post.id}`]))
          )
        )
      ),
    { dispatch: false }
  );

  public updatePostSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.updatePostSuccess),
        switchMap((action) =>
          this.showToast('posts.updateSuccess', 'success').pipe(
            tap(() => this.router.navigate([`/posts/${action.post.id}`]))
          )
        )
      ),
    { dispatch: false }
  );

  public deletePostSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.deletePostSuccess),
        switchMap(() =>
          this.showToast('posts.deleteSuccess', 'success').pipe(
            tap(() => this.router.navigate(['/posts']))
          )
        )
      ),
    { dispatch: false }
  );

  public postFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          PostActions.loadPostsFailure,
          PostActions.loadPostFailure,
          PostActions.createPostFailure,
          PostActions.updatePostFailure,
          PostActions.deletePostFailure
        ),
        switchMap((action) =>
          this.showToast(
            toErrorKey(action.error),
            'error',
            toErrorParams(action.error)
          )
        )
      ),
    { dispatch: false }
  );

  public navigateOnLoadPostFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PostActions.loadPostFailure),
        tap(() => this.router.navigate(['/posts']))
      ),
    { dispatch: false }
  );

  private showToast(
    key: string,
    level: 'success' | 'error',
    params?: MessageParams
  ): Observable<string> {
    return this.translate
      .get(key, params)
      .pipe(tap((message: string) => this.toastr[level](message)));
  }
}
