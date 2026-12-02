import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { productFeature } from './pages/products/store/product-features';
import { provideEffects } from '@ngrx/effects';
import * as productEffect from './pages/products/store/product-effects';
import { profileFeature } from './pages/profile/store/profile-feature';
import * as  profileEffects  from './pages/profile/store/profile-effects';
import { cartFeature } from './pages/cart/store/cart-feature';
import * as cartEffects from "./pages/cart/store/cart-effects";

export const routes: Routes = [

  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },
   {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then(m => m.Register)
  },

  {
    path: '',
    loadComponent: () => import ('./pages/main-layout').then((m) => m.MainLayout),
    canActivate: [],
    providers: [provideState(cartFeature), provideEffects(cartEffects)],
    children: [
    {
      path: '',
      pathMatch: 'full',
      redirectTo: 'products'
    },
    {
      path: 'cart',
      loadComponent: () => import('./pages/cart/cart').then(m => m.Cart)
    },
    {
      path: 'products',
      loadComponent: () => import('./pages/products/product').then(m => m.Product),
      // when we do not want to manage state globally.
      providers: [provideState(productFeature), provideEffects(productEffect)],
    },
    {
      path: 'profile',
      loadComponent: () => import('./pages/profile/profile').then(m => m.Profile),
      providers: [provideState(profileFeature), provideEffects(profileEffects)],
    }
    ]
  },
];
