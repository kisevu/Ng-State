
import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { RegisterRequest } from "../services/auth-api";

// We are using Action Groups and we are trying to group all our actions.

export const authActions = createActionGroup({
  source: 'Auth',
  events: {
    login: props<{username:string; password:string}>(),
    loginSuccess: props<{token:string, userId: number | null}>(),
    loginFailure: props<{error: string}>(),
    logout: emptyProps(),
    // registerSuccess:props<{id:number; username:string;email:string;password:string}>(),
    register: props<RegisterRequest>(),
    registerSuccess: emptyProps(),
    registerFailure:props<{error:string}>(),
  }

});
