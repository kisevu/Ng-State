import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LucideAngularModule, Instagram, Facebook, FacebookIcon, InstagramIcon } from 'lucide-angular';

@Component({
  selector: "app-footer",
  imports: [RouterLink,LucideAngularModule],
  template: `
    <footer class="bg-indigo-950 text-indigo-100">
      <section class="border-b border-white/10 bg-indigo-900/60">
        <div class="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-9 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div class="max-w-lg">
            <p class="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-indigo-300">A little note from us</p>
            <h2 class="m-0 text-xl font-bold tracking-tight text-white sm:text-2xl">Make room for better cooking.</h2>
            <p class="mb-0 mt-2 text-sm leading-6 text-indigo-200">Get first looks at kitchen essentials, new arrivals, and offers worth opening.</p>
          </div>
          <form class="flex w-full max-w-md gap-2" aria-label="Newsletter sign up">
            <label class="sr-only" for="footer-email">Email address</label>
            <input
              class="min-w-0 flex-1 rounded-lg border border-white/15 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-400/20"
              id="footer-email"
              type="email"
              placeholder="Your email address"
              autocomplete="email"
            />
            <button class="shrink-0 rounded-lg bg-indigo-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-300/30" type="button">
              Sign me up
            </button>
          </form>
        </div>
      </section>

      <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          <section class="col-span-2 sm:col-span-3 lg:col-span-1">
            <a class="inline-flex items-center gap-3 text-white no-underline" routerLink="/products" aria-label="Kitchen with Confidence home">
              <img class="size-12 rounded-lg object-cover ring-1 ring-white/20" src="/images/logo.jpg" alt="" />
              <span class="max-w-44 text-base font-extrabold leading-tight tracking-tight sm:text-lg">Kitchen <span class="text-indigo-300">with Confidence</span></span>
            </a>
            <p class="mt-4 max-w-xs text-sm leading-6 text-indigo-200">
              Thoughtfully chosen cookware and kitchen essentials to help you cook, serve, and share with confidence.
            </p>
            <div class="mt-5 flex items-center gap-3" aria-label="Social media">
              <a class="grid size-9 place-items-center rounded-full border border-white/15 text-indigo-100 transition hover:border-indigo-300 hover:bg-white/10 hover:text-white" href="https://instagram.com" aria-label="Instagram">
                <!-- <svg class="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm5 3.1a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4Zm0 2.2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5.1-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
                </svg> -->
                <lucide-icon [img]='icons.InstagramIcon' class="size-4 mr-2"/>
              </a>
              <a class="grid size-9 place-items-center rounded-full border border-white/15 text-indigo-100 transition hover:border-indigo-300 hover:bg-white/10 hover:text-white" href="https://facebook.com" aria-label="Facebook">
                <!-- <svg class="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
                </svg> -->
                <lucide-icon [img]='icons.FacebookIcon' class='size-4 mr-2'/>
              </a>
              <a class="grid size-9 place-items-center rounded-full border border-white/15 text-indigo-100 transition hover:border-indigo-300 hover:bg-white/10 hover:text-white" href="https://pinterest.com" aria-label="Pinterest">
                <svg class="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.8 0 1.2.6 1.2 1.4 0 .8-.5 2- .8 3.1-.2.9.4 1.6 1.3 1.6 1.6 0 2.8-1.7 2.8-4.1 0-2.1-1.5-3.5-3.6-3.5-2.5 0-4 1.9-4 3.9 0 .8.3 1.6.7 2 .2.2.2.3.2.6l-.3 1c-.1.3-.3.4-.6.2-1.1-.5-1.8-2.2-1.8-3.6 0-2.9 2.1-5.6 6.1-5.6 3.2 0 5.7 2.3 5.7 5.3 0 3.2-2 5.9-4.8 5.9-.9 0-1.8-.5-2.1-1.1l-.6 2.4c-.2.9-.8 1.9-1.2 2.5A10 10 0 1 0 12 2Z" />
                </svg>
              </a>
            </div>
          </section>

          <nav aria-label="Shop links">
            <h3 class="mb-4 mt-0 text-sm font-bold text-white">Shop</h3>
            <ul class="m-0 list-none space-y-3 p-0 text-sm">
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/products">Shop all</a></li>
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/products">Cookware</a></li>
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/products">Knives &amp; utensils</a></li>
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/products">Bakeware &amp; tabletop</a></li>
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/products">Sale</a></li>
            </ul>
          </nav>

          <nav aria-label="Customer account links">
            <h3 class="mb-4 mt-0 text-sm font-bold text-white">Your account</h3>
            <ul class="m-0 list-none space-y-3 p-0 text-sm">
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/profile">My profile</a></li>
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/cart">Shopping cart</a></li>
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/login">Sign in</a></li>
              <li><a class="text-indigo-200 no-underline transition hover:text-white" routerLink="/register">Create account</a></li>
            </ul>
          </nav>

          <section class="col-span-2 sm:col-span-1 lg:col-span-1">
            <h3 class="mb-4 mt-0 text-sm font-bold text-white">Here to help</h3>
            <p class="mb-4 mt-0 text-sm leading-6 text-indigo-200">Questions about an order or need a hand finding something?</p>
            <a class="inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-indigo-400 underline-offset-4 transition hover:text-indigo-200" href="mailto:support@example.com">
              Contact customer care
              <span aria-hidden="true">→</span>
            </a>
            <p class="mb-0 mt-3 text-xs text-indigo-300">We’re happy to help.</p>
          </section>
        </div>

        <section class="mt-12 grid gap-4 border-y border-white/10 py-6 sm:grid-cols-3" aria-label="Shopping benefits">
          <div class="flex items-center gap-3">
            <span class="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-indigo-200" aria-hidden="true">
              <svg class="size-5 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]" viewBox="0 0 24 24" fill="none">
                <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
                <circle cx="7.5" cy="18" r="1.5" />
                <circle cx="17.5" cy="18" r="1.5" />
              </svg>
            </span>
            <div><p class="m-0 text-sm font-semibold text-white">Free shipping</p><p class="m-0 mt-0.5 text-xs text-indigo-300">On orders over $50</p></div>
          </div>
          <div class="flex items-center gap-3">
            <span class="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-indigo-200" aria-hidden="true">
              <svg class="size-5 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]" viewBox="0 0 24 24" fill="none">
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <div><p class="m-0 text-sm font-semibold text-white">Secure checkout</p><p class="m-0 mt-0.5 text-xs text-indigo-300">Shop with confidence</p></div>
          </div>
          <div class="flex items-center gap-3">
            <span class="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-indigo-200" aria-hidden="true">
              <svg class="size-5 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]" viewBox="0 0 24 24" fill="none">
                <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
                <path d="M3 3v5h5M12 7v5l3 2" />
              </svg>
            </span>
            <div><p class="m-0 text-sm font-semibold text-white">Easy returns</p><p class="m-0 mt-0.5 text-xs text-indigo-300">A simple, stress-free process</p></div>
          </div>
        </section>

        <div class="flex flex-col gap-4 pt-6 text-xs text-indigo-300 sm:flex-row sm:items-center sm:justify-between">
          <p class="m-0">© {{ currentYear }} Kitchen with Confidence. All rights reserved.</p>
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Accepted payment methods">
            <span class="font-semibold uppercase tracking-wider text-indigo-200">Secure payments</span>
            <span class="rounded border border-white/15 px-2 py-1 font-bold tracking-wide text-white">VISA</span>
            <span class="rounded border border-white/15 px-2 py-1 font-bold text-white">MC</span>
            <span class="rounded border border-white/15 px-2 py-1 font-bold text-white">AMEX</span>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class Footer {
  readonly currentYear = new Date().getFullYear();

   protected readonly icons = { InstagramIcon, FacebookIcon};
}
