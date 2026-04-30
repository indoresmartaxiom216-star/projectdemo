import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Predictivemaintenance } from './predictivemaintenance';

describe('Predictivemaintenance', () => {
  let component: Predictivemaintenance;
  let fixture: ComponentFixture<Predictivemaintenance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Predictivemaintenance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Predictivemaintenance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
