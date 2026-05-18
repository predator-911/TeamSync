import { getAuthSession } from '@/lib/auth';
import { getUserProjectIds, requireProjectMembership } from '@/lib/permissions';
import { prisma } from '@/lib/prisma';
import { taskSchema } from '@/lib/validations';

export async function GET() {
  const s = await getAuthSession();
  if (!s?.user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const projectIds = await getUserProjectIds(s.user.id);
  const tasks = await prisma.task.findMany({
    where:
      s.user.role === 'ADMIN'
        ? { projectId: { in: projectIds } }
        : { assignedUserId: s.user.id, projectId: { in: projectIds } },
  });

  return Response.json(tasks);
}

export async function POST(req: Request) {
  const s = await getAuthSession();
  if (!s?.user || s.user.role !== 'ADMIN') return Response.json({ error: 'Forbidden' }, { status: 403 });

  try {
    const parsed = taskSchema.safeParse(await req.json());
    if (!parsed.success) return Response.json({ error: 'Invalid' }, { status: 400 });

    const membershipOk = await requireProjectMembership(s.user.id, parsed.data.projectId);
    if (!membershipOk) return Response.json({ error: 'Forbidden project scope' }, { status: 403 });

    const assigneeInProject = await prisma.projectMember.findUnique({
      where: { userId_projectId: { userId: parsed.data.assignedUserId, projectId: parsed.data.projectId } },
    });
    if (!assigneeInProject) return Response.json({ error: 'Assignee must belong to project' }, { status: 400 });

    const t = await prisma.task.create({
      data: {
        ...parsed.data,
        dueDate: new Date(parsed.data.dueDate),
        createdById: s.user.id,
      },
    });

    await prisma.activityLog.create({
      data: { userId: s.user.id, action: 'Task created', metadata: { taskId: t.id } },
    });
    return Response.json(t, { status: 201 });
  } catch {
    return Response.json({ error: 'Bad request' }, { status: 400 });
  }
}
