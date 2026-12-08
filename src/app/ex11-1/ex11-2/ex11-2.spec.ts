import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ex112 } from './ex11-2';

describe('Ex112', () => {
  let component: Ex112;
  let fixture: ComponentFixture<Ex112>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ex112],
    }).compileComponents();

    fixture = TestBed.createComponent(Ex112);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
