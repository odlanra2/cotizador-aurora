import { TestBed } from '@angular/core/testing';
import { DatosPersonasPage } from './datos-personas';

describe('DatosPersonasPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatosPersonasPage],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(DatosPersonasPage);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
