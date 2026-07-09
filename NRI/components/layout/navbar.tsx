import Link from 'next/link';
import { Button } from '../ui/button';

export function Navbar({ role }: { role: 'admin' | 'student' }) {
  return (
    <div className="flex flex-col gap-4 rounded-[32px] border border-slate-800 bg-slate-950/70 p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-400">Welcome back</p>
        <h1 className="mt-2 text-2xl font-semibold text-white">{role === 'admin' ? 'Admin Dashboard' : 'Student Dashboard'}</h1>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/auth/login" className="rounded-2xl bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700">
          Logout
        </Link>
      </div>
    </div>
  );
}
