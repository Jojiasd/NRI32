'use client';

import { Navbar } from '../../../components/layout/navbar';
import { Sidebar } from '../../../components/layout/sidebar';

export default function AdminAttendancePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-slate-100">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-[1600px] flex-col gap-6 lg:flex-row">
        <Sidebar />
        <div className="flex-1 space-y-6">
          <Navbar role="admin" />
          <section className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-soft">
            <h2 className="text-3xl font-semibold text-white">Attendance</h2>
            <p className="mt-4 text-slate-400">Review attendance summaries and class participation data.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
