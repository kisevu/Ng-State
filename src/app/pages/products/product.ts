import { Component, inject, OnInit } from "@angular/core";
import { Store } from "@ngrx/store";
import { productActions } from "./store/product-actions";
import { productFeature } from "./store/product-features";
import { toSignal } from "@angular/core/rxjs-interop";
import { ProductCard } from "../../core/components/product-card";
import { cartActions } from "../cart/store/cart-actions";

import { Product as ProductType } from "../products/types/product-type";

@Component({
  selector: "app-product",
  imports: [ProductCard],
  template: `
    <main class="min-h-[65vh] bg-[#f7f7f4]">
      <section class="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
        <div class="mb-8 flex flex-col gap-6 border-b border-slate-200 pb-8 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
          <div class="max-w-2xl">
            <p class="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-indigo-700">Thoughtful finds for your home</p>
            <h1 class="mb-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">The little things<br class="hidden sm:block" /> that make a kitchen.</h1>
            <p class="mb-0 max-w-xl text-base leading-7 text-slate-600">
              Everyday essentials, carefully chosen to make cooking feel a little more like you.
            </p>
          </div>
          @if (!loading() && !error()) {
            <p class="mb-1 shrink-0 text-sm font-semibold text-slate-500">
              <span class="text-slate-900">{{ products().length }}</span> considered finds
            </p>
          }
        </div>

        @if (loading()) {
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading products" aria-busy="true">
            @for (placeholder of [1, 2, 3, 4]; track placeholder) {
              <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div class="aspect-[4/3] animate-pulse bg-slate-100"></div>
                <div class="space-y-3 p-5">
                  <div class="h-4 w-1/3 animate-pulse rounded bg-slate-100"></div>
                  <div class="h-5 w-full animate-pulse rounded bg-slate-100"></div>
                  <div class="h-4 w-2/3 animate-pulse rounded bg-slate-100"></div>
                </div>
              </div>
            }
          </div>
        } @else if (error()) {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-10 text-center" role="alert">
            <h2 class="mb-2 text-lg font-bold text-rose-950">We couldn't load the collection</h2>
            <p class="mb-5 text-sm text-rose-800">{{ error() }}</p>
            <button
              class="rounded-xl bg-rose-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-200"
              type="button"
              (click)="reloadProducts()"
            >
              Try again
            </button>
          </div>
        } @else if (products().length === 0) {
          <div class="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <h2 class="mb-2 text-lg font-bold text-slate-900">Nothing on the shelves just yet</h2>
            <p class="mb-0 text-sm text-slate-500">Please check back soon for new finds.</p>
          </div>
        } @else {
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            @for (product of products(); track product.id) {
              <app-product-card (addToCart)="onAddToCart($event)" [product]="product" />
            }
          </div>
        }
      </section>
    </main>
  `
})
export class Product implements OnInit {

  private readonly store = inject(Store);
  protected readonly products = toSignal(this.store.select(productFeature.selectFilteredProducts), { initialValue: [] });
  protected readonly loading = toSignal(this.store.select(productFeature.selectLoading), { initialValue: false });
  protected readonly error = toSignal(this.store.select(productFeature.selectError), { initialValue: null });

  ngOnInit(): void {
    this.reloadProducts();
  }

  protected reloadProducts(): void {
    this.store.dispatch(productActions.load());
  }

  protected onAddToCart(product: ProductType): void {
    this.store.dispatch(cartActions.addToCart({ product }));
  }

}
