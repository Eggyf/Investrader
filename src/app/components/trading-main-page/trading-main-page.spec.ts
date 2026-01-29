import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradingMainPage } from './trading-main-page';

describe('TradingMainPage', () => {
  let component: TradingMainPage;
  let fixture: ComponentFixture<TradingMainPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradingMainPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TradingMainPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
