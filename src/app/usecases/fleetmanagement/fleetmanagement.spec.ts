import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fleetmanagement } from './fleetmanagement';

describe('Fleetmanagement', () => {
  let component: Fleetmanagement;
  let fixture: ComponentFixture<Fleetmanagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fleetmanagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fleetmanagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
