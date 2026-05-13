import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Openposition } from './openposition';

describe('Openposition', () => {
  let component: Openposition;
  let fixture: ComponentFixture<Openposition>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Openposition]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Openposition);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
