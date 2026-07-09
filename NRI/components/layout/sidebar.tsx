import Link from 'next/link';

const links = [
  { href: '/admin/dashboard', label: 'Dashboard', section: 'Admin' },
  { href: '/admin/students', label: 'Students', section: 'Admin' },
  { href: '/admin/attendance', label: 'Attendance', section: 'Admin' },
  { href: '/admin/marks', label: 'Marks', section: 'Admin' },
  { href: '/admin/profile', label: 'Profile', section: 'Admin' },
  { href: '/student/dashboard', label: 'Dashboard', section: 'Student' },
  { href: '/student/attendance', label: 'Attendance', section: 'Student' },
  { href: '/student/marks', label: 'Marks', section: 'Student' },
  { href: '/student/profile', label: 'Profile', section: 'Student' },
];

export function Sidebar() {
  return (
    <aside className="w-full max-w-[280px] shrink-0 rounded-[32px] border border-slate-800 bg-slate-950/70 p-6 shadow-soft lg:max-w-[300px]">
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">College Management</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Portal</h2>
        </div>
        <nav className="space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-2xl px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-800"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
