import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Smartbadge } from './smartbadge';

describe('Smartbadge', () => {
  let component: Smartbadge;
  let fixture: ComponentFixture<Smartbadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Smartbadge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Smartbadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
