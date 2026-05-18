import { getAuthSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { projectSchema } from '@/lib/validations';

export async function GET() {
  const s = await getAuthSession();
  if (!s?.user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const projects = await prisma.project.findMany({
    where:
      s.user.role === 'ADMIN'
        ? { members: { some: { userId: s.user.id } } }
        : { members: { some: { userId: s.user.id } } },
    include: { members: true },
  });

  return Response.json(projects);
}

export async function POST(req: Request) {
  const s = await getAuthSession();
  if (!s?.user || s.user.role !== 'ADMIN') return Response.json({ error: 'Forbidden' }, { status: 403 });

  const parsed = projectSchema.safeParse(await req.json());
  if (!parsed.success) return Response.json({ error: 'Invalid' }, { status: 400 });

  const p = await prisma.project.create({
    data: { ...parsed.data, members: { create: { userId: s.user.id } } },
  });
  return Response.json(p, { status: 201 });
}
