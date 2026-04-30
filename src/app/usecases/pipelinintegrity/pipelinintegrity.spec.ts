import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pipelinintegrity } from './pipelinintegrity';

describe('Pipelinintegrity', () => {
  let component: Pipelinintegrity;
  let fixture: ComponentFixture<Pipelinintegrity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pipelinintegrity]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pipelinintegrity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
