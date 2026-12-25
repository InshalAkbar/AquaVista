import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarineCreatures } from './marine-creatures.component';

describe('MarineCreatures', () => {
  let component: MarineCreatures;
  let fixture: ComponentFixture<MarineCreatures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarineCreatures],
    }).compileComponents();

    fixture = TestBed.createComponent(MarineCreatures);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
