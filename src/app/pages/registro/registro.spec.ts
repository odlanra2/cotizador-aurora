import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RegistroPage } from './registro';

describe('RegistroPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(RegistroPage);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
