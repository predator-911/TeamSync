import { getAuthSession } from '@/lib/auth';
import { requireProjectMembership } from '@/lib/permissions';
import { prisma } from '@/lib/prisma';
import { adminTaskPatchSchema, memberTaskPatchSchema } from '@/lib/validations';

export async function PATCH(req: Request, { params }: { params: { taskId: string } }) {
  const s = await getAuthSession();
  if (!s?.user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const task = await prisma.task.findUnique({ where: { id: params.taskId } });
  if (!task) return Response.json({ error: 'Not found' }, { status: 404 });

  const hasProjectAccess = await requireProjectMembership(s.user.id, task.projectId);
  if (!hasProjectAccess) return Response.json({ error: 'Forbidden' }, { status: 403 });

  try {
    if (s.user.role === 'ADMIN') {
      const parsed = adminTaskPatchSchema.safeParse(await req.json());
      if (!parsed.success) return Response.json({ error: 'Invalid payload' }, { status: 400 });

      if (parsed.data.assignedUserId) {
        const assigneeInProject = await prisma.projectMember.findUnique({
          where: { userId_projectId: { userId: parsed.data.assignedUserId, projectId: task.projectId } },
        });
        if (!assigneeInProject) return Response.json({ error: 'Assignee must belong to project' }, { status: 400 });
      }

      const updated = await prisma.task.update({
        where: { id: params.taskId },
        data: {
          ...parsed.data,
          dueDate: parsed.data.dueDate ? new Date(parsed.data.dueDate) : undefined,
        },
      });
      return Response.json(updated);
    }

    if (task.assignedUserId !== s.user.id) return Response.json({ error: 'Forbidden' }, { status: 403 });

    const parsed = memberTaskPatchSchema.safeParse(await req.json());
    if (!parsed.success) return Response.json({ error: 'Invalid payload' }, { status: 400 });

    const updated = await prisma.task.update({ where: { id: params.taskId }, data: parsed.data });
    return Response.json(updated);
  } catch {
    return Response.json({ error: 'Bad request' }, { status: 400 });
  }
}
