import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { ProductApi } from "../services/product-service";
import { catchError, map, of, switchMap } from "rxjs";
import { productActions } from "./product-actions";


export const productEffect = createEffect(
  (
    action$  = inject(Actions),
    productApi = inject(ProductApi),
  ) => {
    return action$.pipe(
      ofType(productActions.load),
      switchMap(() => {
        return productApi.getProducts()
        .pipe(
          map((products) => productActions.loadProductsSuccess({ products })),
          catchError((error) => of(productActions.loadProductsFailure({ error: error.message})))
        );
      })
    );
  },
  {
    functional: true
  }
)
