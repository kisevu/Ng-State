import { UserProfile } from './type/profile-type';
import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { RouterLink } from "@angular/router";
import { Store } from "@ngrx/store";
import { Mail, MapPin, Phone, User } from "lucide-angular";
import { profileFeature } from "./store/profile-feature";
import { profileActions } from "./store/profile-actions";
import { authFeatures } from "../../shared/store/auth-feature";
import { take } from "rxjs";
import { MyStorage } from '../../shared/services/storage';

@Component({
  selector: "app-profile",
  imports: [RouterLink],
  template: `
    <main class="bg-gradient-to-br from-indigo-50 via-slate-50 to-amber-50/60">
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav class="mb-7 flex items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
          <a class="transition hover:text-indigo-700" routerLink="/products">Home</a>
          <span aria-hidden="true">/</span>
          <span class="font-medium text-slate-700" aria-current="page">My account</span>
        </nav>

        <section class="relative isolate mb-8 overflow-hidden rounded-3xl bg-indigo-950 px-6 py-8 shadow-xl shadow-indigo-950/10 sm:px-10 sm:py-10">
          <div class="absolute -right-12 -top-24 -z-10 size-72 rounded-full bg-indigo-500/25 blur-3xl" aria-hidden="true"></div>
          <div class="absolute -bottom-28 right-1/4 -z-10 size-64 rounded-full bg-amber-400/15 blur-3xl" aria-hidden="true"></div>
          <div class="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div class="max-w-2xl">
              <p class="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">Kitchen with Confidence</p>
              <h1 class="m-0 text-3xl font-bold tracking-tight text-white sm:text-4xl">Your account, all in one place.</h1>
              <p class="mb-0 mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
                Keep your details close, check in on your orders, and get back to finding your next kitchen favorite.
              </p>
            </div>
            <a class="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-800 shadow-sm transition hover:bg-indigo-50 focus:outline-none focus:ring-4 focus:ring-white/30" routerLink="/products">
              Explore the collection <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        @if(loading()){
            <div class="col-span-2 flex items-center justify-center p-12">
              <div class="animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" role="status">
                <span class="sr-only">Loading...</span>
              </div>
            </div>
          }@else if(profile()){
            @let userProfile = profile();
            <div class="grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.85fr)]">

          <div class="space-y-6">
            <section class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/5 sm:p-7" aria-labelledby="profile-title">
              <div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex items-center gap-4">
                  <div class="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-xl font-bold text-white shadow-lg shadow-indigo-700/20" aria-hidden="true">
                    {{ initials(userProfile) }}
                  </div>
                  <div class="min-w-0">
                    <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">Your profile</p>
                    <h2 id="profile-title" class="m-0 truncate text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{{ fullName(userProfile) }}</h2>
                    <p class="mb-0 mt-1 truncate text-sm text-slate-500">{{ userProfile.email }}</p>
                  </div>
                </div>
                <span class="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  <span class="size-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
                  Account active
                </span>
              </div>

              <div class="mt-7 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-3">
                <div class="rounded-xl bg-slate-50 p-4">
                  <p class="m-0 text-xs font-semibold uppercase tracking-wide text-slate-500">Orders</p>
                  <p class="mb-0 mt-2 text-lg font-bold text-slate-900">Order history</p>
                  <p class="mb-0 mt-1 text-xs leading-5 text-slate-500">Your purchases, together in one place.</p>
                </div>
                <div class="rounded-xl bg-slate-50 p-4">
                  <p class="m-0 text-xs font-semibold uppercase tracking-wide text-slate-500">Personal details</p>
                  <p class="mb-0 mt-2 text-lg font-bold text-slate-900">Your information</p>
                  <p class="mb-0 mt-1 text-xs leading-5 text-slate-500">The details used for your account.</p>
                </div>
                <div class="rounded-xl bg-slate-50 p-4">
                  <p class="m-0 text-xs font-semibold uppercase tracking-wide text-slate-500">Delivery</p>
                  <p class="mb-0 mt-2 text-lg font-bold text-slate-900">Address book</p>
                  <p class="mb-0 mt-1 text-xs leading-5 text-slate-500">Have your kitchen finds sent your way.</p>
                </div>
              </div>
            </section>

            <section class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/5 sm:p-7" aria-labelledby="orders-title">
              <div class="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p class="mb-1 text-xs font-bold uppercase tracking-widest text-indigo-600">Your purchases</p>
                  <h2 id="orders-title" class="m-0 text-xl font-bold tracking-tight text-slate-900">Recent orders</h2>
                </div>
                <a class="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 no-underline transition hover:text-indigo-900" routerLink="/cart">
                  Go to cart <span aria-hidden="true">→</span>
                </a>
              </div>

              <div class="mt-6 flex flex-col items-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-8 text-center">
                <span class="grid size-12 place-items-center rounded-full bg-indigo-100 text-indigo-700" aria-hidden="true">
                  <svg class="size-6 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]" viewBox="0 0 24 24" fill="none">
                    <path d="M3 7h18v13H3zM3 7l2-4h14l2 4M8 11h8" />
                  </svg>
                </span>
                <h3 class="mb-0 mt-4 text-base font-semibold text-slate-900">Your next favorite starts here</h3>
                <p class="mb-0 mt-1 max-w-sm text-sm leading-6 text-slate-500">
                  When you place an order, its updates and details will be easy to find right here.
                </p>
                <a class="mt-5 inline-flex items-center justify-center rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white no-underline transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-200" routerLink="/products">
                  Browse kitchen essentials
                </a>
              </div>
            </section>
          </div>

          <aside class="space-y-6">
            <section class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/5 sm:p-6" aria-labelledby="details-title">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <p class="mb-1 text-xs font-bold uppercase tracking-widest text-indigo-600">Account</p>
                  <h2 id="details-title" class="m-0 text-lg font-bold tracking-tight text-slate-900">Personal details</h2>
                </div>
                <span class="grid size-10 place-items-center rounded-xl bg-indigo-50 text-indigo-700" aria-hidden="true">
                  <svg class="size-5 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 20a7 7 0 0 1 14 0" />
                  </svg>
                </span>
              </div>

              <dl class="mb-0 mt-5 space-y-4">
                <div class="border-b border-slate-100 pb-4">
                  <dt class="text-xs font-medium text-slate-500">Full name</dt>
                  <dd class="mb-0 mt-1 text-sm font-semibold text-slate-800">{{ fullName(userProfile) }}</dd>
                </div>
                <div class="border-b border-slate-100 pb-4">
                  <dt class="text-xs font-medium text-slate-500">Email address</dt>
                  <dd class="mb-0 mt-1 break-all text-sm font-semibold text-slate-800">{{ userProfile.email }}</dd>
                </div>
                <div>
                  <dt class="text-xs font-medium text-slate-500">Phone number</dt>
                  <dd class="mb-0 mt-1 text-sm font-semibold text-slate-800">{{ userProfile.phone || 'Not added' }}</dd>
                </div>
              </dl>
            </section>

            <section class="overflow-hidden rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm shadow-amber-900/5 sm:p-6" aria-labelledby="address-title">
              <div class="flex items-center gap-3">
                <span class="grid size-10 place-items-center rounded-xl bg-amber-100 text-amber-800" aria-hidden="true">
                  <svg class="size-5 stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]" viewBox="0 0 24 24" fill="none">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div>
                  <p class="mb-0 text-xs font-bold uppercase tracking-widest text-amber-800">Delivery made easy</p>
                  <h2 id="address-title" class="mb-0 mt-1 text-lg font-bold tracking-tight text-slate-900">Address book</h2>
                </div>
              </div>
              @if (userProfile.address) {
                <p class="mb-0 mt-4 text-sm leading-6 text-slate-600">
                  {{ userProfile.address.number }} {{ userProfile.address.street }}<br />
                  {{ userProfile.address.city }}, {{ userProfile.address.zipcode }}
                </p>
              } @else {
                <p class="mb-0 mt-4 text-sm leading-6 text-slate-600">
                  Add a delivery address at checkout and keep your next order moving smoothly.
                </p>
              }
              <a class="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-900 no-underline transition hover:text-amber-700" routerLink="/products">
                Find something for your kitchen <span aria-hidden="true">→</span>
              </a>
            </section>

            <section class="rounded-2xl border border-indigo-100 bg-indigo-50/80 p-5 sm:p-6" aria-label="Shopping help">
              <p class="mb-1 text-sm font-bold text-slate-900">Need a hand?</p>
              <p class="mb-3 mt-0 text-sm leading-6 text-slate-600">We’re here to help you find the right tools for your kitchen.</p>
              <a class="text-sm font-semibold text-indigo-700 underline decoration-indigo-300 underline-offset-4 transition hover:text-indigo-900" href="mailto:support@example.com">Contact customer care</a>
            </section>
          </aside>
        </div>
          }
          @else if(error()){
            <div class="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
              <p class="mb-0 text-sm font-semibold text-red-700">{{ error() }}</p>
            </div>
          } @else {
            <div class="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <p class="mb-0 text-sm text-slate-600">No profile information is available.</p>
            </div>
          }


      </div>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Profile  implements OnInit{

  protected readonly icons = { Mail, Phone, User, MapPin };

  private readonly store = inject(Store);

  protected readonly profile = toSignal(this.store.select(profileFeature.selectProfile));
  protected readonly loading = toSignal(this.store.select(profileFeature.selectLoading));
  protected readonly error = toSignal(this.store.select(profileFeature.selectError));
  protected readonly userId = toSignal(this.store.select(authFeatures.selectUserId));

  private readonly storage = inject(MyStorage);

  // constructor() {
  //   this.store.select(authFeatures.selectUserId).pipe(take(1)).subscribe((userId) => {
  //     if (userId !== null) {
  //       this.store.dispatch(profileActions.loadProfile({ userId }));
  //     }
  //   });
  // }

  ngOnInit(): void {
      const userId = this.userId() || this.storage.getUserId();
      if(userId){
        this.store.dispatch(profileActions.loadProfile({ userId }));
      }
  }

  protected fullName(profile: UserProfile): string {
    const name = [profile.name?.firstname, profile.name?.lastname].filter(Boolean).join(' ');
    return name || profile.username;
  }

  protected initials(profile: UserProfile): string {
    const fullName = this.fullName(profile);
    return fullName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }
}
