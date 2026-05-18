import { getAuthSession } from '@/lib/auth';
import { getUserProjectIds } from '@/lib/permissions';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const s = await getAuthSession();
  if (!s?.user) redirect('/login');

  const projectIds = await getUserProjectIds(s.user.id);
  const where = { projectId: { in: projectIds } };

  const [total, completed, overdue, recent] = await Promise.all([
    prisma.task.count({ where }),
    prisma.task.count({ where: { ...where, status: 'COMPLETED' } }),
    prisma.task.count({ where: { ...where, dueDate: { lt: new Date() }, status: { not: 'COMPLETED' } } }),
    prisma.activityLog.findMany({ take: 8, orderBy: { createdAt: 'desc' }, include: { user: true } }),
  ]);

  return (
    <div className='space-y-6 p-6'>
      <h1 className='text-3xl font-bold'>TaskForge Dashboard</h1>
      <div className='grid gap-4 md:grid-cols-3'>
        {[
          ['Total Tasks', total],
          ['Completed', completed],
          ['Overdue', overdue],
        ].map(([k, v]) => (
          <div key={String(k)} className='rounded-xl border bg-slate-900/40 p-4 shadow'>
            {k}
            <p className='text-3xl font-bold'>{String(v)}</p>
          </div>
        ))}
      </div>
      <section className='rounded-xl border p-4'>
        <h2 className='mb-3 text-xl'>Recent Activity</h2>
        {recent.length === 0 && <p className='text-sm text-slate-400'>No activity yet.</p>}
        {recent.map((a) => (
          <p key={a.id} className='text-sm text-slate-300'>
            {a.user.name} — {a.action}
          </p>
        ))}
      </section>
    </div>
  );
}
