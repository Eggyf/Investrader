import { Routes } from '@angular/router';
import { Homepage } from './components/homepage/homepage';
import { Dashboard } from './components/dashboard/dashboard';
import { InvestMainPage } from './components/invest-main-page/invest-main-page';
import { TradingMainPage } from './components/trading-main-page/trading-main-page';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';

export const routes: Routes = [
  {
    path: '',
    component: Homepage
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'invest',
    component: InvestMainPage
  },
  {
    path: 'trading',
    component: TradingMainPage
  },
  {
    path: '**',
    redirectTo: ''
  }

];
