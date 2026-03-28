import { TestBed } from '@angular/core/testing';
import { ComponentFixture } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Mitarbeiterall } from './mitarbeiterall';

describe('Mitarbeiterall', () => {
  let component: Mitarbeiterall;
  let fixture: ComponentFixture<Mitarbeiterall>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mitarbeiterall],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Mitarbeiterall);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
