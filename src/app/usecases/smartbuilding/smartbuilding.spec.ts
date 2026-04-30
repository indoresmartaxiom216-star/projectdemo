import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Smartbuilding } from './smartbuilding';

describe('Smartbuilding', () => {
  let component: Smartbuilding;
  let fixture: ComponentFixture<Smartbuilding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Smartbuilding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Smartbuilding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
