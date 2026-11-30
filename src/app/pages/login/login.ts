import { Component, inject, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Button } from "../../shared/components/button";
import { form, FormField, minLength, required } from '@angular/forms/signals';
import { FormsModule } from "@angular/forms";
import { FormErrors } from "../../shared/components/form-errors";
import { Store } from "@ngrx/store";
import { authActions } from "../../shared/store/auth-actions";
import { authFeatures } from "../../shared/store/auth-feature";
import { toSignal } from "@angular/core/rxjs-interop";

@Component({
  selector: "app-login",
  imports: [RouterLink, Button, FormField, FormsModule, FormErrors],
  template: `
    <section
      class="w-full max-w-md rounded-2xl bg-slate p-8 shadow-xl ring-1 ring-slate-900/5 sm:p-10"
      aria-labelledby="login-title"
    >
      <header class="mb-8 text-center">
        <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600">
          ngrx store
        </p>
        <h1 id="login-title" class="text-3xl font-bold tracking-tight text-slate-900">
          Welcome back
        </h1>
        <p class="mt-2 text-sm text-slate-600">Sign in to your account to continue.</p>
      </header>

      <form (ngSubmit)="onSubmit($event)" class="space-y-5">
        <div>
          <label for="username" class="mb-2 block text-sm font-medium text-slate-700">
            username
          </label>
          <input
            id="username"
            type="username"
            [formField]= "loginForm.username"
            autocomplete="username"
            placeholder="you@example.com"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
         <app-form-errors  [control]="loginForm.username()"></app-form-errors>
        </div>

        <div>
          <label for="password" class="mb-2 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            [formField]="loginForm.password"
            autocomplete="password"
            placeholder="Enter your password"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
           <!-- @if (loginForm.password().touched() && loginForm.password().invalid()) {
              @for (error of loginForm.password().errors(); track error.kind) {
                <p class="text-sm text-red-600 mt-1">{{error.message}}</p>
              }
          } -->
              <app-form-errors [control]="loginForm.password()"></app-form-errors>
        </div>

        <div class="flex items-center justify-between gap-4 text-sm">
          <label class="flex items-center gap-2 text-slate-600">
            <input
              name="remember"
              type="checkbox"
              class="size-4 rounded border-slate-300 accent-indigo-600 focus:ring-indigo-500"
            />
            Remember me
          </label>
          <button type="button" class="font-medium text-indigo-600 hover:text-indigo-700">
            Forgot password?
          </button>
        </div>

        <button appButton
        variant="primary"
          type="submit"
          [disabled]="loginForm().invalid() || isLoading()"
          class="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          {{ isLoading() ? 'Signing In...' : 'Sign In' }}
        </button>
      </form>

      <p class="mt-8 text-center text-sm text-slate-600">
        Don’t have an account?
        <a routerLink="/register" class="font-semibold text-indigo-600 hover:text-indigo-700">
          Create one
        </a>
      </p>
    </section>
  `,
  host: {
    class: 'min-h-screen flex items-center justify-center bg-slate-100 p-4'
  }
})
export class Login {

  loginModel = signal({
    username: '',
    password: ''
  });

  loginForm  = form(this.loginModel, (rootPath) => {
    required(rootPath.username, {message: 'Username is required'});
    required(rootPath.password,{message: 'Password is required'});
    minLength(rootPath.password, 6, {message: 'Password must be at least 6 characters long'});
  });


  private readonly store =  inject(Store);

  protected readonly isLoading = toSignal(this.store.select(authFeatures.selectIsLoading));
  onSubmit(event: Event){
    event.preventDefault();
    if(this.loginForm().valid()){
      this.store.dispatch(authActions.login(this.loginForm().value()));
    }else{
      console.log('Form is invalid');
    }
  }

}
