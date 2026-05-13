import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Openpositionapply } from './openpositionapply';

describe('Openpositionapply', () => {
  let component: Openpositionapply;
  let fixture: ComponentFixture<Openpositionapply>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Openpositionapply]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Openpositionapply);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
