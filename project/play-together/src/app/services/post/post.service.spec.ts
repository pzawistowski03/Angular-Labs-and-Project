import { TestBed } from '@angular/core/testing';

import { PostService } from './post.service';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { DEFAULT_POST_QUERY } from '../../features/dto/post.model';

describe('PostService', () => {
  let service: PostService;
  let controller: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PostService);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => controller.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should request the default page without optional filters', () => {
    service.getPosts(DEFAULT_POST_QUERY).subscribe();

    const request = controller.expectOne((req) => req.url === '/api/v1/posts');

    expect(request.request.params.get('page')).toBe('0');
    expect(request.request.params.get('size')).toBe('10');
    expect(request.request.params.get('sort')).toBe('createdAt,desc');
    expect(request.request.params.has('title')).toBeFalse();
    expect(request.request.params.has('game')).toBeFalse();
    expect(request.request.params.has('microphone')).toBeFalse();
    request.flush({
      content: [],
      page: { size: 10, number: 0, totalElements: 0, totalPages: 0 },
    });
  });

  it('should send the filters and sorting that were chosen', () => {
    service
      .getPosts({
        title: 'example',
        game: 'example game',
        microphone: false,
        sort: 'minimumAge',
        direction: 'asc',
        page: 2,
        size: 5,
      })
      .subscribe();

    const request = controller.expectOne((req) => req.url === '/api/v1/posts');

    expect(request.request.params.get('title')).toBe('example');
    expect(request.request.params.get('game')).toBe('example game');
    expect(request.request.params.get('microphone')).toBe('false');
    expect(request.request.params.get('sort')).toBe('minimumAge,asc');
    expect(request.request.params.get('page')).toBe('2');
    request.flush({
      content: [],
      page: { size: 5, number: 2, totalElements: 0, totalPages: 0 },
    });
  });
});
