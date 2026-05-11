import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Casestudiesform } from './casestudiesform';

describe('Casestudiesform', () => {
  let component: Casestudiesform;
  let fixture: ComponentFixture<Casestudiesform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Casestudiesform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Casestudiesform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
