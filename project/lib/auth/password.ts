export type PasswordStrength = {
  score: number;
  label: 'Weak' | 'Fair' | 'Good' | 'Strong';
  messages: string[];
};

const passwordRules = [
  { test: (value: string) => value.length >= 8, message: 'At least 8 characters' },
  { test: (value: string) => /[A-Z]/.test(value), message: 'One uppercase letter' },
  { test: (value: string) => /[a-z]/.test(value), message: 'One lowercase letter' },
  { test: (value: string) => /\d/.test(value), message: 'One number' },
  { test: (value: string) => /[^A-Za-z0-9]/.test(value), message: 'One special character' },
];

export function getPasswordStrength(password: string): PasswordStrength {
  const passed = passwordRules.filter((rule) => rule.test(password));
  const messages = passwordRules
    .filter((rule) => !rule.test(password))
    .map((rule) => rule.message);

  const score = passed.length;
  const label =
    score <= 2 ? 'Weak' : score === 3 ? 'Fair' : score === 4 ? 'Good' : 'Strong';

  return { score, label, messages };
}

export function isStrongPassword(password: string) {
  return getPasswordStrength(password).score === passwordRules.length;
}
