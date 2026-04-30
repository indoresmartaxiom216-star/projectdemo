import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Evthermal } from './evthermal';

describe('Evthermal', () => {
  let component: Evthermal;
  let fixture: ComponentFixture<Evthermal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Evthermal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Evthermal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
