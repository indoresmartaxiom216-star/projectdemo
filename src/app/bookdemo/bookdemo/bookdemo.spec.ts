import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bookdemo } from './bookdemo';

describe('Bookdemo', () => {
  let component: Bookdemo;
  let fixture: ComponentFixture<Bookdemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bookdemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bookdemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
