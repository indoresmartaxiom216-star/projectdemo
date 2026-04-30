import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Coldchain } from './coldchain';

describe('Coldchain', () => {
  let component: Coldchain;
  let fixture: ComponentFixture<Coldchain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Coldchain]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Coldchain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
