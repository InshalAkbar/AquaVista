import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OceanConservation } from './ocean-conservation.component';

describe('OceanConservation', () => {
  let component: OceanConservation;
  let fixture: ComponentFixture<OceanConservation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OceanConservation],
    }).compileComponents();

    fixture = TestBed.createComponent(OceanConservation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
