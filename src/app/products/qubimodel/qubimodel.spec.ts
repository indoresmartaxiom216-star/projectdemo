import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Qubimodel } from './qubimodel';

describe('Qubimodel', () => {
  let component: Qubimodel;
  let fixture: ComponentFixture<Qubimodel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Qubimodel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Qubimodel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
