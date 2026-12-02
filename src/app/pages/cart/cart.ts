import { Component, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { LucideAngularModule, Minus, Plus, ShoppingBag, Trash2} from "lucide-angular";
import { Button } from "../../shared/components/button";
import { RouterLink } from "@angular/router";
import { Store } from "@ngrx/store";
import { toSignal } from "@angular/core/rxjs-interop";
import { cartFeature } from "./store/cart-feature";
import { CurrencyPipe } from "@angular/common";
import { cartActions } from "./store/cart-actions";

@Component({
  selector: "app-cart",
  imports: [FormsModule, LucideAngularModule, Button, RouterLink, CurrencyPipe],
  template: ` 
  <div class="py-8 max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold text-slate-900 mb-8">Shopping Cart</h1>

    <!-- Loading  -->

    @if(loading()){
      <div class="flex items-center justify-center h-64">
        <p class="text-slate-500">Loading cart...</p>
      </div>
    }@else if(items()?.length){
      <div class="grid gap-6 lg:grid-cols-3">
        <div class="lg:col-span-2 space-y-4">
          @for (item of items(); track item.product.id) {
            <div class="bg-white rounded-xl shadow-md p-4 flex gap-4">
              <img 
              [src]="item.product.image"
              [alt]="item.product.title"
              class="size-24 object-contain rounded-lg bg-slate-50"
               />
               <div class="flex-1 min-1-0">
                <h3 class="font-semibold text-slate-900 line-clamp-2">{{item.product.title}}</h3>
                <p class="text-sm text-slate-500 mt-1">{{item.product.category}}</p>
                <p class="text-lg font-bold text-slate-900 mt-2">{{item.product.price | currency}}</p>
               </div>
               <div class="flex flex-col items-md justify-between">
                <button
                type="button"
                class="p-2 text-slate-400 hover:text-red-500 transition-colors"
                (click)="onRemove(item.product.id)" >
                <lucide-icon 
                [img]="icons.Trash2" 
                class="size-5"/>
                </button>
                <div class="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                  <button
                  type="button"
                  class="p-1 hover:bg-slate-200 rounded transition-colors"
                  (click)="onUpdateQuantity(item.product.id, item.quantity - 1)"
                  >
                  <lucide-icon [img]="icons.Minus" class="size-4"/>
                  </button>
                  <span class="w-8 text-center font-medium">
                    {{item.quantity}}
                  </span>
                    <button
                  type="button"
                  class="p-1 hover:bg-slate-200 rounded transition-colors"
                  (click)="onUpdateQuantity(item.product.id, item.quantity + 1)"
                  >
                  <lucide-icon [img]="icons.Plus" class="size-4"/>
                  </button>
                </div>
               </div>
            </div>
          }
        </div>
        <aside class="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-md lg:sticky lg:top-6" aria-labelledby="cart-summary-title">
          <h2 id="cart-summary-title" class="mb-6 text-xl font-bold text-slate-900">Order summary</h2>
          <div class="space-y-4 border-b border-slate-200 pb-4 text-sm">
            <div class="flex justify-between gap-4 text-slate-600">
              <span>Items</span>
              <span>{{ cartItemCount() }}</span>
            </div>
            <div class="flex justify-between gap-4 font-semibold text-slate-900">
              <span>Subtotal</span>
              <span>{{ cartTotal() | currency }}</span>
            </div>
          </div>
          <p class="my-4 text-xs leading-5 text-slate-500">Shipping and taxes are calculated separately.</p>
          <button
            type="button"
            class="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-700"
            (click)="onClearCart()"
          >
            Clear cart
          </button>
        </aside>
      </div>
    }@else{
      <div class="flex flex-col items-center justify-center h-64 bg-white rounded-xl shadow-md">
        <lucide-icon [img]="icons.ShoppingBag" class="text-slate-300 mb-4"/>
        <p class="text-xl font-medium text-slate-500 mb-2">Your cart is empty</p>
        <p class="text-slate-400 mb-6">Looks like you haven't added anything yet.</p>
        <a appButton routerLink="/products">Continue Shopping</a>
      </div>
    }

    <!-- items.length -->

    <!-- Empty cart  -->
  </div>
  `
})
export class Cart {

  protected readonly icons = {ShoppingBag, Trash2, Minus, Plus};

  private readonly  store = inject(Store);

  protected readonly loading = toSignal(this.store.select(cartFeature.selectLoading));

  protected readonly items = toSignal(this.store.select(cartFeature.selectItems));
  protected readonly cartItemCount = toSignal(this.store.select(cartFeature.selectCartCount), { initialValue: 0 });
  protected readonly cartTotal = toSignal(this.store.select(cartFeature.selectCartTotal), { initialValue: 0 });



  protected onRemove(productId: number ){
    this.store.dispatch(cartActions.removeFromCart({ productId }));
  }


  protected onUpdateQuantity(productId: number, quantity: number ){
    this.store.dispatch(cartActions.updateQuantity({ productId, quantity}));
  }


  protected onClearCart(){
    this.store.dispatch(cartActions.clearCart());
  }

  
}
