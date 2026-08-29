import AuthCard from '@/components/auth/auth-card';

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <AuthCard mode="signup" />
    </main>
  );
}
