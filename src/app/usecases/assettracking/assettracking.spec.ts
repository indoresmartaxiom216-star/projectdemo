import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Assettracking } from './assettracking';

describe('Assettracking', () => {
  let component: Assettracking;
  let fixture: ComponentFixture<Assettracking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Assettracking]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Assettracking);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
