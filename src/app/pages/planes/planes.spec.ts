import { TestBed } from '@angular/core/testing';
import { PlanesPage } from './planes';

describe('PlanesPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanesPage],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(PlanesPage);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
