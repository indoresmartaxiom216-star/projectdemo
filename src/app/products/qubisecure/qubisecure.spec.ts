import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Qubisecure } from './qubisecure';

describe('Qubisecure', () => {
  let component: Qubisecure;
  let fixture: ComponentFixture<Qubisecure>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Qubisecure]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Qubisecure);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
