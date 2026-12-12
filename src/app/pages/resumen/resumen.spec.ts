import { TestBed } from '@angular/core/testing';
import { ResumenPage } from './resumen';

describe('ResumenPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResumenPage],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ResumenPage);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
