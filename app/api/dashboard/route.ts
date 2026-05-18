import { getAuthSession } from '@/lib/auth';
import { getUserProjectIds } from '@/lib/permissions';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const s = await getAuthSession();
  if (!s?.user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const projectIds = await getUserProjectIds(s.user.id);
  const baseWhere = { projectId: { in: projectIds } };

  const [total, completed, overdue, upcoming] = await Promise.all([
    prisma.task.count({ where: baseWhere }),
    prisma.task.count({ where: { ...baseWhere, status: 'COMPLETED' } }),
    prisma.task.count({ where: { ...baseWhere, dueDate: { lt: new Date() }, status: { not: 'COMPLETED' } } }),
    prisma.task.findMany({ where: { ...baseWhere, dueDate: { gt: new Date() } }, take: 5, orderBy: { dueDate: 'asc' } }),
  ]);

  return Response.json({ total, completed, overdue, upcoming });
}
