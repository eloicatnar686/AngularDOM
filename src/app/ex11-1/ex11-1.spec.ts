import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ex111 } from './ex11-1';

describe('Ex111', () => {
  let component: Ex111;
  let fixture: ComponentFixture<Ex111>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ex111],
    }).compileComponents();

    fixture = TestBed.createComponent(Ex111);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
