import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestMainPage } from './invest-main-page';

describe('InvestMainPage', () => {
  let component: InvestMainPage;
  let fixture: ComponentFixture<InvestMainPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvestMainPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvestMainPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
