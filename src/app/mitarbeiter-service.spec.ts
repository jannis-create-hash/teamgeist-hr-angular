import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MitarbeiterService } from './mitarbeiter-service';

describe('MitarbeiterService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
  });

  it('should be created', () => {
    const service = TestBed.inject(MitarbeiterService);
    expect(service).toBeTruthy();
  });
});
