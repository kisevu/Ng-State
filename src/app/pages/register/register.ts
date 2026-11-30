import { Component, inject, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Button } from "../../shared/components/button";
import { FormErrors } from "../../shared/components/form-errors";
import { form, FormField, minLength, required, validate } from "@angular/forms/signals";
import { FormsModule } from "@angular/forms";
import { registerSchema } from "./register-schema";
import { Store } from "@ngrx/store";
import { toSignal } from "@angular/core/rxjs-interop";
import { authFeatures } from "../../shared/store/auth-feature";
import { authActions } from "../../shared/store/auth-actions";

@Component({
  selector: "app-register",
  imports: [RouterLink, Button, FormErrors, FormField, FormsModule],
  template: `
    <section
      class="w-full max-w-md rounded-2xl bg-slate p-8 shadow-xl ring-1 ring-slate-900/5 sm:p-10"
      aria-labelledby="register-title"
    >
      <header class="mb-8 text-center">
        <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600">
          ngrx store
        </p>
        <h1 id="register-title" class="text-3xl font-bold tracking-tight text-slate-900">
          Create your account
        </h1>
        <p class="mt-2 text-sm text-slate-600">Sign up to get started.</p>
      </header>

      <form class="space-y-5" (ngSubmit)="onSubmit($event)">
        <div>
          <label for="username" class="mb-2 block text-sm font-medium text-slate-700">
            Username
          </label>
          <input
            id="username"
            type="username"
            [formField]="registerForm.username"
            autocomplete="username"
            placeholder="you@example.com"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
         <app-form-errors
           [control]="registerForm.username()">
         </app-form-errors>
        </div>

        <div>
          <label for="email" class="mb-2 block text-sm font-medium text-slate-700">
            Email address
          </label>
          <input
            id="email"
            type="email"
            [formField]="registerForm.email"
            autocomplete="email"
            placeholder="you@example.com"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          <app-form-errors [control]="registerForm.email()"></app-form-errors>
        </div>

        <div>
          <label for="password" class="mb-2 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            [formField]="registerForm.password"
            autocomplete="new-password"
            placeholder="Create a password"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          <app-form-errors [control]="registerForm.password()"></app-form-errors>
        </div>

        <div>
          <label for="confirm-password" class="mb-2 block text-sm font-medium text-slate-700">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            [formField]="registerForm.confirmPassword"
            autocomplete="new-password"
            placeholder="Re-enter your password"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          <app-form-errors [control]="registerForm.confirmPassword()"></app-form-errors>
        </div>

        <button 
        appButton 
        variant="primary"
        size="lg" 
        type="submit" 
        [disabled]="registerForm().invalid() || isLoading()"
        class="w-full">
          {{ isLoading() ? 'Registering...':'Register'}}
        </button>
      </form>

      <p class="mt-8 text-center text-sm text-slate-600">
        Already have an account?
        <a routerLink="/login" class="font-semibold text-indigo-600 hover:text-indigo-700">
          Login
        </a>
      </p>
    </section>
  `,
  host: {
    class: 'min-h-screen flex items-center justify-center bg-slate-100 p-4'
  }
})
export class Register {

  registerModel = signal({
    username:'',
    email:'',
    password:'',
    confirmPassword: ''
  });


  registerForm = form(this.registerModel, registerSchema);
  private readonly store = inject(Store);
  protected readonly isLoading = toSignal(this.store.select(authFeatures.selectIsLoading));
onSubmit(event: Event){
  event.preventDefault();
  const id = Date.now();
  const { confirmPassword, ...rest } = this.registerForm().value();
  const registerRequest = { id, ...rest};
  this.store.dispatch(authActions.register(registerRequest));
 }
}
