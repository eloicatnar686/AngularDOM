import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ex92 } from './ex9-2';

describe('Ex92', () => {
  let component: Ex92;
  let fixture: ComponentFixture<Ex92>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ex92],
    }).compileComponents();

    fixture = TestBed.createComponent(Ex92);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
