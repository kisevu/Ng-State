import { ApplicationConfig, InjectionToken, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import * as authEffects from './shared/store/auth-effects';
import { authFeatures } from './shared/store/auth-feature';
import { provideNgToast } from 'ng-angular-popup';

export const API_URL = new InjectionToken<string>('API_URL');


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideStore(),
    // register effects and features here
    provideEffects(authEffects),
    provideState(authFeatures),
    {
      provide: API_URL,
      useValue: 'https://fakestoreapi.com'
    },
    provideNgToast({
      duration: 2000,
      position:  'toaster-top-right',
      minWidth:  250
    })
  ],
};

//For Global state sharing, we register here

// https://fakestoreapi.com/auth/login
