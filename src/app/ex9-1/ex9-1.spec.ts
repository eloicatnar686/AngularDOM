import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ex91 } from './ex9-1';

describe('Ex91', () => {
  let component: Ex91;
  let fixture: ComponentFixture<Ex91>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ex91],
    }).compileComponents();

    fixture = TestBed.createComponent(Ex91);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
