import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QRobo } from './q-robo';

describe('QRobo', () => {
  let component: QRobo;
  let fixture: ComponentFixture<QRobo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QRobo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QRobo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
