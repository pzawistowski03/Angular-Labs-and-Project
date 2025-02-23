import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostListComponent } from './post-list.component';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import * as PostActions from '../../../../store/post/post.actions';
import { DEFAULT_POST_QUERY } from '../../../../features/dto/post.model';

registerLocaleData(localePl);

describe('PostListComponent', () => {
  let component: PostListComponent;
  let fixture: ComponentFixture<PostListComponent>;
  let store: MockStore;
  let element: HTMLElement;

  const state = {
    posts: {
      posts: [
        {
          id: '1',
          title: 'example title',
          content: 'content',
          ownerUsername: 'exampleowner',
          microphoneRequired: false,
          minimumAge: 18,
          createdAt: '2025-02-01T10:00:00',
          games: [{ id: 'g1', title: 'example game' }],
        },
      ],
      page: { size: 10, number: 0, totalElements: 25, totalPages: 3 },
      query: { ...DEFAULT_POST_QUERY, title: 'example' },
      listStatus: 'loaded',
      selectedPost: null,
      selectedStatus: 'idle',
      error: null,
    },
    games: { games: [], error: null },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideMockStore({ initialState: state }), provideRouter([])],
      imports: [PostListComponent, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(PostListComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    store = TestBed.inject<MockStore<object>>(MockStore);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the posts of the current page', () => {
    expect(element.textContent).toContain('example title');
    expect(element.querySelectorAll('li a').length).toBe(1);
  });

  it('should format the date for the current language', () => {
    expect(element.textContent).toContain('2/1/25');

    TestBed.inject(TranslateService).use('pl');
    fixture.detectChanges();

    expect(element.textContent).toContain('1.02.2025, 10:00');
  });

  it('should show pagination only when there is more than one page', () => {
    expect(element.querySelector('app-pagination nav')).not.toBeNull();
  });

  it('should request the next page with the active filters', () => {
    const dispatch = spyOn(store, 'dispatch');

    const next = element.querySelectorAll<HTMLButtonElement>(
      'app-pagination button'
    )[1];
    next.click();

    expect(dispatch).toHaveBeenCalledWith(
      PostActions.loadPosts({
        query: { ...DEFAULT_POST_QUERY, title: 'example', page: 1 },
      })
    );
  });

  it('should go back to the first page when the filters change', () => {
    const dispatch = spyOn(store, 'dispatch');

    (
      component as unknown as {
        onFilterChanged(values: object): void;
      }
    ).onFilterChanged({
      title: 'example',
      game: null,
      microphone: null,
      sort: 'title',
      direction: 'asc',
    });

    expect(dispatch).toHaveBeenCalledWith(
      PostActions.loadPosts({
        query: {
          title: 'example',
          game: null,
          microphone: null,
          sort: 'title',
          direction: 'asc',
          page: 0,
          size: 10,
        },
      })
    );
  });

  it('should explain when no posts match', () => {
    store.setState({
      ...state,
      posts: {
        ...state.posts,
        posts: [],
        page: { ...state.posts.page, totalPages: 0 },
      },
    });
    fixture.detectChanges();

    expect(element.textContent).toContain('posts.empty');
  });

  it('should say that posts are loading instead of claiming there are none', () => {
    store.setState({
      ...state,
      posts: { ...state.posts, posts: [], listStatus: 'loading' },
    });
    fixture.detectChanges();

    expect(element.textContent).toContain('posts.loading');
    expect(element.textContent).not.toContain('posts.empty');
  });

  it('should tell the user when loading the posts failed', () => {
    store.setState({
      ...state,
      posts: { ...state.posts, posts: [], listStatus: 'error' },
    });
    fixture.detectChanges();

    expect(element.textContent).toContain('posts.loadFailed');
  });
});
