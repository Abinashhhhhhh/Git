import { LogoutButton } from '@/components/auth/LogoutButton';
import { ProfileCard } from '@/components/profile/ProfileCard';
import { requireAuth } from '@/lib/auth/guards';

export const metadata = {
  title: 'Profile',
};

export default async function ProfilePage() {
  const session = await requireAuth();

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-4xl space-y-6">
        <ProfileCard user={session.user} />
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft-sm">
          <h2 className="font-serif text-2xl font-bold text-foreground">Account Settings</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Profile editing, address book, and wishlist management are ready for the next feature slice.
          </p>
          <div className="mt-5">
            <LogoutButton />
          </div>
        </div>
      </div>
    </section>
  );
}
