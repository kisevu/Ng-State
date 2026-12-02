import { Product } from "../../products/types/product-type";



export interface CartItem {
  product: Product;
  quantity: number;
}
