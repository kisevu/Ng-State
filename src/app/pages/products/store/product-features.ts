import { createFeature, createReducer, on } from "@ngrx/store";
import { Product } from "../types/product-type"
import { productActions } from "./product-actions";


export type  ProductState = {
  products: Product [];
  filteredProducts: Product[]; // filtered records based on search
  searchQuery:string | null;
  error: string | null;
  loading: boolean;
};

export const initialProductState : ProductState = {
  products: [],
  filteredProducts: [],
  searchQuery: null,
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
      filteredProducts: products,
      loading: false,
      error: null,
    })),

    on(productActions.loadProductsFailure, ( state, { error }) => ({
      ...state,
      error,
      loading: false,
    })),

    on(productActions.search, (state, { searchQuery }) => {
      const filteredProducts = state.products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );

      return {
        ...state,
        searchQuery,
        filteredProducts,
      };
    }),
  ),
});
