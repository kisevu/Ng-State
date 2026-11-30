import { createFeature, createReducer, on } from "@ngrx/store";
import { Product } from "../types/product-type"
import { productActions } from "./product-actions";


export type  ProductState = {
  products: Product [];
  error: string | null;
  loading: boolean;
};

export const initialProductState : ProductState = {
  products: [],
  error: null,
  loading: false,
}



export const productFeature = createFeature({
  name: "products",
  reducer: createReducer(
    initialProductState,

    on(productActions.load, (state) => ({
      ...state,
      loading: true,
    })),

    on(productActions.loadProductsSuccess, (state, { products }) => ({
      ...state,
      products,
      loading: false,
      error: null,
    })),

    on(productActions.loadProductsFailure, ( state, { error }) => ({
      ...state,
      error,
      loading: false,
    })),
    
  )
})
