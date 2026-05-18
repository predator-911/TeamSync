import { getAuthSession } from '@/lib/auth';
import { requireProjectMembership } from '@/lib/permissions';
import { commentSchema } from '@/lib/validations';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const s = await getAuthSession();
  if (!s?.user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const p = commentSchema.safeParse(await req.json());
  if (!p.success) return Response.json({ error: 'Invalid' }, { status: 400 });

  const task = await prisma.task.findUnique({ where: { id: p.data.taskId } });
  if (!task) return Response.json({ error: 'Task not found' }, { status: 404 });

  const hasAccess = await requireProjectMembership(s.user.id, task.projectId);
  if (!hasAccess) return Response.json({ error: 'Forbidden' }, { status: 403 });

  const c = await prisma.taskComment.create({ data: { ...p.data, userId: s.user.id } });
  return Response.json(c, { status: 201 });
}
