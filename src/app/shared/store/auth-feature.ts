import { createFeature, createReducer, on } from "@ngrx/store";
import { authActions } from "./auth-actions";

export type AuthState = {
  token: string | null;
  userId: number |  null;
  error: string | null;
  isLoading: boolean;
};

// we need to initialize the state as below

export const initialAuthState: AuthState = {
  token: null,
  userId: null,
  error: null,
  isLoading: false
}


// create feature
export const authFeatures =  createFeature({
  name: 'auth',
  reducer: createReducer(
    initialAuthState,

    // so typically we are listening to the actions below and updating the state
    // first action which we will listen is a success
    // Here when we create our auth features, selector is automatically created
    on(authActions.loginSuccess, (state, { token, userId }) => ({
      ...state,
      token,
      userId,
      isLoading: false
    })),

    //second action which we will listen is a failure
    on(authActions.loginFailure, (state, { error }) => ({
      ...state,
      token: null,
      error,
    })),

    on(authActions.login, (state) => ({
      ...state,
      isLoading: true,
      error: null
    })),

    on(authActions.registerSuccess, (state) => ({
      ...state,
      isLoading: false,
    })),

    on(authActions.registerFailure, (state, { error }) => ({
      ...state,
      isLoading: false,
      error,
    })),

  )
})






