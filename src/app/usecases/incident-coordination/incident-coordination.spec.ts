import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncidentCoordination } from './incident-coordination';

describe('IncidentCoordination', () => {
  let component: IncidentCoordination;
  let fixture: ComponentFixture<IncidentCoordination>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncidentCoordination]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncidentCoordination);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
