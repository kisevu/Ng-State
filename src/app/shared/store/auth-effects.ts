import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AuthApi} from '../services/auth-api';
import { Router } from "@angular/router";
import { authActions } from "./auth-actions";
import { catchError, map, of, switchMap } from "rxjs";
import { MyStorage } from "../services/storage";
import { extractToken } from "../utils/extractToken";
import { NgToastService } from "ng-angular-popup";


export const loginEffect = createEffect(
  (
    actions$ = inject(Actions),
    authApi =  inject(AuthApi),
    router = inject(Router),
    storage = inject(MyStorage),
    ngToast = inject(NgToastService)
  ) => {
    return actions$.pipe(
      ofType(authActions.login),
      switchMap((loginRequest) => {
        return authApi.login(loginRequest).pipe(
          map((response) => {
            router.navigateByUrl('/products');
            ngToast.success('Login Successful', 'SUCCESS');
            storage.setItem('ngrxstore_token', response.token);
            const payload = extractToken(response.token);
            if(payload){
              return authActions.loginSuccess({ token : response.token, userId: payload.sub});
            }
            return authActions.loginSuccess({ token: response.token, userId: null});
          }),
          catchError(( error ) => {
            ngToast.danger('Login Failed','ERROR')
            return of(authActions.loginFailure({ error: error.message }));
          })
        );
      })
    )
  },

  {
    functional: true
  }
);



export const registerEffect = createEffect(
  (actions$ = inject(Actions), authApi = inject(AuthApi),router = inject(Router),
toast = inject(NgToastService)) => {
    return actions$.pipe(
      ofType(authActions.register),
      switchMap((registerRequest) => {
        return authApi.register(registerRequest).pipe(
          map(() => {
            router.navigateByUrl('/login');
            toast.success('Registration was successful.', 'SUCCESS');
            return authActions.registerSuccess();
          }),
          catchError(( error ) => {
            toast.danger('Registration Failed','ERROR');
            return of(authActions.registerFailure({ error: error.message }));
          })
        );
      })
    )
  },
  {
    functional: true,
  }
);
