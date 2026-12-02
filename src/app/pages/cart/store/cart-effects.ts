import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { MyStorage } from "../../../shared/services/storage";
import { cartActions } from "./cart-actions";
import { map, tap, withLatestFrom } from "rxjs";
import { Store } from "@ngrx/store";
import { cartFeature } from "./cart-feature";



const CART_STORAGE_KEY = 'ngrxstore_cart';

export const loadCartEffect = createEffect(
  (action$ = inject(Actions), storage = inject(MyStorage)) => {
    return action$.pipe(
      ofType(cartActions.load),
      map(() => {
        const cartData = storage.getItem(CART_STORAGE_KEY);
       const items = cartData ? JSON.parse(cartData) : [];
       return cartActions.loadSuccess({ items });
      })
    );
  },
  {
    functional: true,
  }
);


export const addToCartEffect = createEffect(
  (action$ = inject(Actions)) => {
    return action$.pipe(
      ofType(cartActions.addToCart),
      map(({ product }) => cartActions.addToCartSuccess({ product }))
    );
  },
    {
      functional: true,
    }
);



export const persistCartEffect = createEffect(
  (
    action$ = inject(Actions),
    storage = inject(MyStorage),
    store = inject(Store)
  ) => {
    return action$.pipe(
      ofType(
        cartActions.addToCartSuccess,
        cartActions.removeFromCart,
        cartActions.updateQuantity,
        cartActions.clearCart,
      ),
      withLatestFrom(store.select(cartFeature.selectItems)),
      tap(([, items]) => {
        storage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      })
    );
  },

  {
    functional: true,
    dispatch: false,
  }
)
