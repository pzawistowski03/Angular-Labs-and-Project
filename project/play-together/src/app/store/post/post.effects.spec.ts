import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Action } from '@ngrx/store';
import { provideMockActions } from '@ngrx/effects/testing';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { firstValueFrom, Observable, of, throwError } from 'rxjs';

import { PostEffects } from './post.effects';
import * as PostActions from './post.actions';
import { PostService } from '../../services/post/post.service';
import { DEFAULT_POST_QUERY } from '../../features/dto/post.model';
import { TEST_POST } from '../../../testing/fixtures';

describe('PostEffects', () => {
  let actions$: Observable<Action>;
  let effects: PostEffects;
  let postService: jasmine.SpyObj<PostService>;
  let toastr: jasmine.SpyObj<ToastrService>;
  let router: jasmine.SpyObj<Router>;

  const page = {
    content: [TEST_POST],
    page: { size: 10, number: 0, totalElements: 1, totalPages: 1 },
  };
  const postDto = {
    title: TEST_POST.title,
    content: TEST_POST.content,
    microphoneRequired: TEST_POST.microphoneRequired,
    minimumAge: TEST_POST.minimumAge,
    games: TEST_POST.games,
  };

  function httpError(status: number, code?: string): HttpErrorResponse {
    return new HttpErrorResponse({ status, error: code ? { code } : null });
  }

  beforeEach(() => {
    postService = jasmine.createSpyObj<PostService>('PostService', [
      'getPosts',
      'getPost',
      'createPost',
      'updatePost',
      'deletePost',
    ]);
    toastr = jasmine.createSpyObj<ToastrService>('ToastrService', [
      'success',
      'error',
    ]);
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [
        PostEffects,
        provideMockActions(() => actions$),
        { provide: PostService, useValue: postService },
        { provide: ToastrService, useValue: toastr },
        { provide: Router, useValue: router },
      ],
    });
    effects = TestBed.inject(PostEffects);
  });

  it('should load the requested page of posts', async () => {
    postService.getPosts.and.returnValue(of(page));
    actions$ = of(PostActions.loadPosts({ query: DEFAULT_POST_QUERY }));

    expect(await firstValueFrom(effects.loadPosts$)).toEqual(
      PostActions.loadPostsSuccess({ page })
    );
    expect(postService.getPosts).toHaveBeenCalledWith(DEFAULT_POST_QUERY);
  });

  it('should report a failure to load posts', async () => {
    postService.getPosts.and.returnValue(throwError(() => httpError(0)));
    actions$ = of(PostActions.loadPosts({ query: DEFAULT_POST_QUERY }));

    expect(await firstValueFrom(effects.loadPosts$)).toEqual(
      PostActions.loadPostsFailure({ error: 'NETWORK' })
    );
  });

  it('should map a missing post to a not-found error', async () => {
    postService.getPost.and.returnValue(
      throwError(() => httpError(404, 'NOT_FOUND'))
    );
    actions$ = of(PostActions.loadPost({ id: 'missing' }));

    expect(await firstValueFrom(effects.loadPost$)).toEqual(
      PostActions.loadPostFailure({ error: 'NOT_FOUND' })
    );
  });

  it('should create a post and emit it', async () => {
    postService.createPost.and.returnValue(of(TEST_POST));
    actions$ = of(PostActions.createPost({ post: postDto }));

    expect(await firstValueFrom(effects.createPost$)).toEqual(
      PostActions.createPostSuccess({ post: TEST_POST })
    );
  });

  it('should keep validation codes returned while creating a post', async () => {
    postService.createPost.and.returnValue(
      throwError(() => httpError(400, 'AGE_MIN'))
    );
    actions$ = of(PostActions.createPost({ post: postDto }));

    expect(await firstValueFrom(effects.createPost$)).toEqual(
      PostActions.createPostFailure({ error: 'AGE_MIN' })
    );
  });

  it('should update a post with its id', async () => {
    postService.updatePost.and.returnValue(of(TEST_POST));
    actions$ = of(PostActions.updatePost({ post: postDto, id: TEST_POST.id }));

    expect(await firstValueFrom(effects.updatePost$)).toEqual(
      PostActions.updatePostSuccess({ post: TEST_POST })
    );
    expect(postService.updatePost).toHaveBeenCalledWith(postDto, TEST_POST.id);
  });

  it('should delete a post without sending a token', async () => {
    postService.deletePost.and.returnValue(of(undefined));
    actions$ = of(PostActions.deletePost({ id: TEST_POST.id }));

    expect(await firstValueFrom(effects.deletePost$)).toEqual(
      PostActions.deletePostSuccess()
    );
    expect(postService.deletePost).toHaveBeenCalledWith(TEST_POST.id);
  });

  it('should open the new post after creating it', async () => {
    actions$ = of(PostActions.createPostSuccess({ post: TEST_POST }));

    await firstValueFrom(effects.createPostSuccess$);

    expect(toastr.success).toHaveBeenCalledWith('posts.createSuccess');
    expect(router.navigate).toHaveBeenCalledWith([`/posts/${TEST_POST.id}`]);
  });

  it('should return to the list after deleting a post', async () => {
    actions$ = of(PostActions.deletePostSuccess());

    await firstValueFrom(effects.deletePostSuccess$);

    expect(toastr.success).toHaveBeenCalledWith('posts.deleteSuccess');
    expect(router.navigate).toHaveBeenCalledWith(['/posts']);
  });

  it('should show one translated toast for every kind of failure', async () => {
    actions$ = of(PostActions.deletePostFailure({ error: 'NOT_POST_OWNER' }));

    await firstValueFrom(effects.postFailure$);

    expect(toastr.error).toHaveBeenCalledOnceWith('errors.forbidden');
  });

  it('should leave the post page when it cannot be loaded', async () => {
    actions$ = of(PostActions.loadPostFailure({ error: 'NOT_FOUND' }));

    await firstValueFrom(effects.navigateOnLoadPostFailure$);

    expect(router.navigate).toHaveBeenCalledWith(['/posts']);
  });
});
