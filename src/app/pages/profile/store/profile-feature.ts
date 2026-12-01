import { createFeature, createReducer, on } from "@ngrx/store";
import { UserProfile } from "../type/profile-type";
import { profileActions } from "./profile-actions";


export type ProfileState = {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
};

const initialProfileState : ProfileState = {
  profile: null,
  loading: false,
  error: null,
};


export const profileFeature = createFeature({
  name: 'profile',
  reducer: createReducer(
    initialProfileState, 

    on(profileActions.loadProfile, ( state ) => ({
      ...state,
      loading: true,
      error: null,
    })),

    on(profileActions.loadProfileSuccess, ( state, { profile }) => ({
      ...state, 
      loading: false, 
      profile,
    })),

    on(profileActions.loadProfileFailure, ( state, { error }) => ({
      ...state,
      loading: false,
      error: error,
    })),

  )
})