import { AuthShell } from '@/components/auth/AuthShell';
import { RegisterForm } from '@/components/auth/RegisterForm';

export const metadata = {
  title: 'Register',
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Join The Crochet Nest for order tracking, saved details, and member-only updates."
    >
      <RegisterForm />
    </AuthShell>
  );
}
