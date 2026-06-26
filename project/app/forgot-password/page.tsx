import { AuthShell } from '@/components/auth/AuthShell';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';

export const metadata = {
  title: 'Forgot Password',
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset access"
      subtitle="Enter your email. The reset flow UI is ready; email delivery can be connected next."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
