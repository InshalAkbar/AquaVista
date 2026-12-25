import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OceanDestinations } from './ocean-destinations.component';

describe('OceanDestinations', () => {
  let component: OceanDestinations;
  let fixture: ComponentFixture<OceanDestinations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OceanDestinations],
    }).compileComponents();

    fixture = TestBed.createComponent(OceanDestinations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
