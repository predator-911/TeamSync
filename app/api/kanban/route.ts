import { getAuthSession } from '@/lib/auth';
import { getUserProjectIds } from '@/lib/permissions';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const s = await getAuthSession();
  if (!s?.user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const projectIds = await getUserProjectIds(s.user.id);
  const tasks = await prisma.task.findMany({
    where:
      s.user.role === 'ADMIN'
        ? { projectId: { in: projectIds } }
        : { projectId: { in: projectIds }, assignedUserId: s.user.id },
  });

  return Response.json(tasks);
}
