import { TestBed } from '@angular/core/testing';

import { ThemeService } from './theme.service';
import { TEST_PROVIDERS } from '../../../testing/test-providers';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...TEST_PROVIDERS],
    });
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
