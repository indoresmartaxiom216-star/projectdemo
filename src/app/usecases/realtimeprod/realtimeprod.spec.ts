import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Realtimeprod } from './realtimeprod';

describe('Realtimeprod', () => {
  let component: Realtimeprod;
  let fixture: ComponentFixture<Realtimeprod>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Realtimeprod]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Realtimeprod);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
