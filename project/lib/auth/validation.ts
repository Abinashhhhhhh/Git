import { isStrongPassword } from './password';

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string) {
  return /^\S+@\S+\.\S+$/.test(email);
}

export function validateRegisterInput(input: {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptedTerms?: boolean;
}) {
  const errors: Record<string, string> = {};

  if (!input.name?.trim()) errors.name = 'Name is required.';
  if (!input.email?.trim() || !isValidEmail(input.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!input.password || !isStrongPassword(input.password)) {
    errors.password =
      'Password must include uppercase, lowercase, number, special character, and 8+ characters.';
  }
  if (input.password !== input.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!input.acceptedTerms) {
    errors.acceptedTerms = 'You must accept the terms and conditions.';
  }

  return errors;
}
