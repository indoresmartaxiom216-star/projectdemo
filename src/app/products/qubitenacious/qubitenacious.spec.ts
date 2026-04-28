import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Qubitenacious } from './qubitenacious';

describe('Qubitenacious', () => {
  let component: Qubitenacious;
  let fixture: ComponentFixture<Qubitenacious>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Qubitenacious]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Qubitenacious);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
