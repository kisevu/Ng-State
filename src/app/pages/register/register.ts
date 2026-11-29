import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Button } from "../../shared/components/button";
import { FormErrors } from "../../shared/components/form-errors";
import { form, FormField, minLength, required, validate } from "@angular/forms/signals";
import { FormsModule } from "@angular/forms";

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
            id="emailAddress"
            type="email"
            [formField]="registerForm.emailAddress"
            autocomplete="email"
            placeholder="you@example.com"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          <app-form-errors [control]="registerForm.emailAddress()"></app-form-errors>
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
        [disabled]="registerForm().invalid()"
        class="w-full">
          Register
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
    emailAddress:'',
    password:'',
    confirmPassword: ''
  });
registerForm = form(this.registerModel, (rootPath) => {
  required(rootPath.username, {
    message: 'Username is required'
  });

  required(rootPath.emailAddress, {
    message: 'Email address is required'
  });

  required(rootPath.password, {
    message: 'Password is required'
  });

  minLength(rootPath.password, 6, {
    message: 'Password must be at least 6 characters long'
  });

  required(rootPath.confirmPassword, {
    message: 'Confirm Password is required'
  });

  minLength(rootPath.confirmPassword, 6, {
    message: 'Confirm Password must be at least 6 characters long'
  });

  validate(rootPath.confirmPassword, ({ value, valueOf }) => {
    const confirmPassword = value();
    const password = valueOf(rootPath.password);

    if (confirmPassword !== password) {
      return {
        kind: 'passwordMismatch',
        message: 'Passwords do not match'
      };
    }

    return null;
  });
});

onSubmit(event: Event){
  event.preventDefault();
  if(this.registerForm().valid()){
    console.log('Register Data: ', this.registerForm().value());
  }else{
    console.log('Form is invalid');
  }
  
}
}
