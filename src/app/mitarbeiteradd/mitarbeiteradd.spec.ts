import { TestBed } from '@angular/core/testing';
import { ComponentFixture } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Mitarbeiteradd } from './mitarbeiteradd';

describe('Mitarbeiteradd', () => {
  let component: Mitarbeiteradd;
  let fixture: ComponentFixture<Mitarbeiteradd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mitarbeiteradd],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Mitarbeiteradd);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
