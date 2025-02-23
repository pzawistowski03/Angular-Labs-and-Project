import { postReducer } from './post.reducer';
import * as PostActions from './post.actions';
import { initialPostState } from './post.state';
import { DEFAULT_POST_QUERY, Post } from '../../features/dto/post.model';

const post: Post = {
  id: '1',
  title: 'example title',
  content: 'example content',
  ownerUsername: 'exampleowner',
  microphoneRequired: true,
  minimumAge: 18,
  createdAt: new Date('2025-02-01T10:00:00Z'),
  games: [],
};

describe('postReducer', () => {
  it('should remember the query that is being loaded', () => {
    const query = { ...DEFAULT_POST_QUERY, title: 'example', page: 3 };

    const state = postReducer(
      initialPostState,
      PostActions.loadPosts({ query })
    );

    expect(state.query).toEqual(query);
  });

  it('should store the loaded page and its metadata', () => {
    const page = {
      content: [post],
      page: { size: 10, number: 1, totalElements: 11, totalPages: 2 },
    };

    const state = postReducer(
      { ...initialPostState, error: 'INTERNAL' },
      PostActions.loadPostsSuccess({ page })
    );

    expect(state.posts).toEqual([post]);
    expect(state.page).toEqual(page.page);
    expect(state.error).toBeNull();
  });

  it('should keep the previous posts when loading fails', () => {
    const previous = { ...initialPostState, posts: [post] };

    const state = postReducer(
      previous,
      PostActions.loadPostsFailure({ error: 'NETWORK' })
    );

    expect(state.posts).toEqual([post]);
    expect(state.error).toBe('NETWORK');
  });

  it('should track the status of the list while loading', () => {
    const loading = postReducer(
      initialPostState,
      PostActions.loadPosts({ query: DEFAULT_POST_QUERY })
    );
    const loaded = postReducer(
      loading,
      PostActions.loadPostsSuccess({
        page: {
          content: [],
          page: { size: 10, number: 0, totalElements: 0, totalPages: 0 },
        },
      })
    );
    const failed = postReducer(
      loading,
      PostActions.loadPostsFailure({ error: 'NETWORK' })
    );

    expect(initialPostState.listStatus).toBe('idle');
    expect(loading.listStatus).toBe('loading');
    expect(loaded.listStatus).toBe('loaded');
    expect(failed.listStatus).toBe('error');
  });

  it('should track the status of the selected post while loading', () => {
    const loading = postReducer(
      initialPostState,
      PostActions.loadPost({ id: post.id })
    );
    const loaded = postReducer(loading, PostActions.loadPostSuccess({ post }));
    const failed = postReducer(
      loading,
      PostActions.loadPostFailure({ error: 'NOT_FOUND' })
    );

    expect(loading.selectedStatus).toBe('loading');
    expect(loaded.selectedStatus).toBe('loaded');
    expect(failed.selectedStatus).toBe('error');
  });

  it('should select a post after it was loaded or updated', () => {
    const loaded = postReducer(
      initialPostState,
      PostActions.loadPostSuccess({ post })
    );
    const updated = postReducer(
      loaded,
      PostActions.updatePostSuccess({
        post: { ...post, title: 'updated title' },
      })
    );

    expect(loaded.selectedPost).toEqual(post);
    expect(updated.selectedPost?.title).toBe('updated title');
  });
});
