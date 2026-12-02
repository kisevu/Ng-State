import { Component, inject, OnInit, signal } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { Store } from "@ngrx/store";
import { MyStorage } from "../../shared/services/storage";
import { authActions } from "../../shared/store/auth-actions";
import { Button } from "../../shared/components/button";
import { LucideAngularModule,LogOut, User, ShoppingCart } from 'lucide-angular';
import { toSignal } from "@angular/core/rxjs-interop";
import { productActions } from "../../pages/products/store/product-actions";
import { productFeature } from "../../pages/products/store/product-features";
import { FormsModule } from "@angular/forms";
import { cartFeature } from "../../pages/cart/store/cart-feature";
import { cartActions } from "../../pages/cart/store/cart-actions";

@Component({
  selector: "app-header",
  imports: [RouterLink, RouterLinkActive, Button, LucideAngularModule, FormsModule],
  template: `
    <div class="flex min-h-[34px] flex-wrap items-center justify-center gap-x-2 bg-indigo-950 px-4 py-1.5 text-center text-xs tracking-wide text-white">
      <p class="m-0">Kitchen essentials for everyday inspiration.</p>
      <a class="font-semibold text-indigo-200 transition hover:text-white" routerLink="/products">
        Explore the collection <span aria-hidden="true">→</span>
      </a>
    </div>
    <header class="border-b border-slate-200 bg-white shadow-[0_5px_18px_rgb(23_32_51_/_4%)]">
      <div class="mx-auto grid min-h-[88px] max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:grid-cols-[1fr_minmax(240px,430px)_1fr] lg:gap-8 lg:px-8 lg:py-0">
        <a class="flex w-fit items-center gap-2.5 text-slate-900 no-underline" routerLink="/products" aria-label="Kitchen with Confidence home">
          <img class="size-11 rounded-xl object-cover shadow-sm ring-1 ring-slate-900/10" src="/images/logo.jpg" alt="" />
          <span class="max-w-36 text-sm font-extrabold leading-tight tracking-tight sm:max-w-none sm:text-base lg:text-lg">Kitchen <span class="text-indigo-600">with Confidence</span></span>
        </a>

        <label class="col-span-2 flex h-11 min-w-0 items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-500 transition focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-100 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <span class="sr-only">Search products</span>
          <svg class="w-5 shrink-0 stroke-current [stroke-linecap:round] [stroke-width:1.8]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4 4" />
          </svg>
          <input
          [ngModel]="searchQuery()"
          (ngModelChange)="onSearch($event)"
          class="min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
          type="search"
          placeholder="Search products..." />
          <span class="hidden whitespace-nowrap text-xs text-slate-400 xl:inline">Find something you love</span>
        </label>

        <div class="flex items-center justify-end gap-3 sm:gap-5">
          <a class="inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-sm font-semibold text-slate-600 no-underline transition hover:text-indigo-700" routerLink="/profile" aria-label="Profile">
            <!-- <svg class="size-5 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg> -->
            <lucide-icon [img]="icons.User" class="size-4 mr-2"/>
            <span class="hidden sm:inline">Profile</span>
          </a>
          <a class="relative inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-sm font-semibold text-slate-600 no-underline transition hover:text-indigo-700" routerLink="/cart" [attr.aria-label]="'Shopping cart, ' + cartItemCount() + ' items'">
            <!-- <svg class="size-5 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.6L21 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
              <app-
            </svg> -->
            <lucide-icon [img]="icons.ShoppingCart" class="mr-1 size-4"/>
            <span class="hidden sm:inline">Cart</span>
            <span
              class="absolute -right-2 -top-1 grid size-5 place-items-center rounded-full bg-indigo-600 text-[10px] font-bold leading-none text-white ring-2 ring-white"
              aria-live="polite"
              aria-atomic="true"
            >
              {{ cartItemCount() }}
            </span>
          </a>
          <button
          class="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border-0 bg-transparent py-1 font-sans text-sm font-semibold text-slate-600 transition hover:text-indigo-700"
          type="button"
          (click)="logout()"
          appButton
          variant = "secondary"
           aria-label="Log out">
            <!-- <svg class="size-5 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M10 17l5-5-5-5M15 12H3" />
              <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
            </svg> -->
             <lucide-icon [img]="icons.LogOut" class="size-4 mr-2"/>
            <span class="hidden sm:inline">Log out</span>
          </button>
        </div>
      </div>

      <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 border-t border-slate-100 px-4 sm:px-6 lg:px-8" aria-label="Store navigation">
        <div class="flex min-w-0 items-center gap-5 overflow-x-auto sm:gap-8">
          <a class="relative whitespace-nowrap py-3.5 text-xs font-semibold text-slate-600 no-underline transition hover:text-indigo-700 sm:text-sm" routerLink="/products" routerLinkActive="text-indigo-700 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-indigo-600" [routerLinkActiveOptions]="{ exact: true }">Shop all</a>
          <a class="whitespace-nowrap py-3.5 text-xs font-semibold text-slate-600 no-underline transition hover:text-indigo-700 sm:text-sm" routerLink="/products">Cookware</a>
          <a class="whitespace-nowrap py-3.5 text-xs font-semibold text-slate-600 no-underline transition hover:text-indigo-700 sm:text-sm" routerLink="/products">Knives &amp; utensils</a>
          <a class="whitespace-nowrap py-3.5 text-xs font-semibold text-slate-600 no-underline transition hover:text-indigo-700 sm:text-sm" routerLink="/products">Bakeware &amp; tabletop</a>
          <a class="whitespace-nowrap py-3.5 text-xs font-semibold text-orange-700 no-underline transition hover:text-orange-800 sm:text-sm" routerLink="/products">Sale</a>
        </div>
        <p class="m-0 hidden whitespace-nowrap text-xs text-slate-500 lg:block"><span class="mr-1 text-indigo-600" aria-hidden="true">✦</span>Free shipping on orders over $50</p>
      </nav>
    </header>
  `
})
export class Header implements OnInit {
  private readonly store = inject(Store);
  private readonly storage = inject(MyStorage);
  private readonly router = inject(Router);

  protected readonly icons = { LogOut, User,ShoppingCart };

  logout(): void {
    this.storage.removeItem("ngrxstore_token");
    this.store.dispatch(authActions.logout());
    void this.router.navigateByUrl("/login");
  }

  protected readonly products = toSignal(this.store.select(productFeature.selectFilteredProducts), { initialValue: [] });
  protected readonly loading = toSignal(this.store.select(productFeature.selectLoading), { initialValue: false });
  protected readonly error = toSignal(this.store.select(productFeature.selectError), { initialValue: null });

  protected readonly cartItemCount = toSignal(this.store.select(cartFeature.selectCartCount), {
    initialValue: 0,
  });

  protected searchQuery = signal('');

  protected onSearch(query: string) : void {
    this.store.dispatch(productActions.search({ searchQuery:query }));
  }

  ngOnInit(): void {
    this.reloadProducts();
    this.store.dispatch(cartActions.load());
  }

  protected reloadProducts(): void {
    this.store.dispatch(productActions.load());
  }
}
