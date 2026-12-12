import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DatosPersonasPage } from './datos-personas';

describe('DatosPersonasPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatosPersonasPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(DatosPersonasPage);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
