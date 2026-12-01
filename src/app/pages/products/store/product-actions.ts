import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { Product } from "../types/product-type";


export const productActions = createActionGroup({
  source: 'Products',
  events: {
    load: emptyProps(),
    loadProductsSuccess: props<{ products: Product[]}>(),
    loadProductsFailure: props<{ error: string}>(),

    search: props<{ searchQuery: string}>(),
  },
});
