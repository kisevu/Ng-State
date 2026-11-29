import { minLength, required, schema, validate } from "@angular/forms/signals";

export type RegisterModel = {
username: string;
emailAddress: string;
password: string;
confirmPassword:string;
}


export const registerSchema = schema<RegisterModel>((rootPath) => {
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
})