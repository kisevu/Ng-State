import { CurrencyPipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, input, output, signal } from "@angular/core";
import { LucideAngularModule, ShoppingBag, Star } from "lucide-angular";
import { Product } from "../../pages/products/types/product-type";

@Component({
  selector: "app-product-card",
  imports: [CurrencyPipe, LucideAngularModule],
  template: `
    <article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/10">
      <div class="relative grid aspect-[4/3] place-items-center overflow-hidden bg-gradient-to-br from-stone-50 via-amber-50/70 to-indigo-50/60 p-7">
        <span class="absolute left-4 top-4 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600 shadow-sm">
          {{ product().category }}
        </span>
        @if (product().rating.rate >= 4.5) {
          <span class="absolute right-4 top-4 rounded-full bg-indigo-950 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
            Customer favorite
          </span>
        }

        @if (!imageFailed()) {
          <img
            class="h-full w-full object-contain transition duration-500 group-hover:scale-105"
            [src]="product().image"
            [alt]="product().title"
            loading="lazy"
            (error)="imageFailed.set(true)"
          />
        } @else {
          <div class="grid size-20 place-items-center rounded-2xl bg-white/80 text-indigo-300 shadow-sm" role="img" [attr.aria-label]="'Image unavailable for ' + product().title">
            <lucide-icon [img]="icons.ShoppingBag" class="size-9" aria-hidden="true" />
          </div>
        }
      </div>

      <div class="flex flex-1 flex-col p-5 sm:p-6">
        <div class="mb-3 flex items-center gap-2 text-sm">
          <lucide-icon [img]="icons.Star" class="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
          <span class="font-bold text-slate-800">{{ product().rating.rate }}</span>
          <span class="text-slate-400">({{ product().rating.count }} reviews)</span>
        </div>

        <h2 class="mb-2 line-clamp-2 min-h-12 text-base font-bold leading-6 tracking-tight text-slate-900 sm:text-lg">
          {{ product().title }}
        </h2>
        <p class="mb-5 line-clamp-2 text-sm leading-6 text-slate-500">
          {{ product().description }}
        </p>

        <div class="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p class="m-0 text-xl font-extrabold tracking-tight text-slate-950">
            {{ product().price | currency:'USD':'symbol':'1.2-2' }}
          </p>
          <button
            class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-950 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 active:scale-[0.98]"
            type="button"
            [attr.aria-label]="'Add ' + product().title + ' to cart'"
            (click)="addToCart.emit(product())"
          >
            <lucide-icon [img]="icons.ShoppingBag" class="size-4" aria-hidden="true" />
            <span>Add to cart</span>
          </button>
        </div>
      </div>
    </article>
  `,
  host: {
    class: "block h-full",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  protected readonly icons = { ShoppingBag, Star };
  readonly product = input.required<Product>();
  readonly addToCart = output<Product>();
  protected readonly imageFailed = signal(false);
}
