import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Patientmanagement } from './patientmanagement';

describe('Patientmanagement', () => {
  let component: Patientmanagement;
  let fixture: ComponentFixture<Patientmanagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Patientmanagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Patientmanagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
