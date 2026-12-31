import { Suspense } from 'react';
import { isAdminAuthenticated } from '@/lib/auth';
import { AdminLoginForm } from '@/components/AdminLoginForm';
import { AdminDashboard } from '@/components/AdminDashboard';

async function AdminContent() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLoginForm />;
  }
  return <AdminDashboard />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Loading...</div>}>
      <AdminContent />
    </Suspense>
  );
}
