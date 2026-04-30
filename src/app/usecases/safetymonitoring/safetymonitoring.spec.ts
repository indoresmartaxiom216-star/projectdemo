import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Safetymonitoring } from './safetymonitoring';

describe('Safetymonitoring', () => {
  let component: Safetymonitoring;
  let fixture: ComponentFixture<Safetymonitoring>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Safetymonitoring]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Safetymonitoring);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
