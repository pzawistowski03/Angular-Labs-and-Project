import { TestBed } from '@angular/core/testing';

import { PostService } from './post.service';
import { TEST_PROVIDERS } from '../../../testing/test-providers';

describe('PostService', () => {
  let service: PostService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...TEST_PROVIDERS],
    });
    service = TestBed.inject(PostService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
