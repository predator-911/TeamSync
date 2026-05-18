import { prisma } from '@/lib/prisma';
import { signupSchema } from '@/lib/validations';
import { hash } from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const parsed = signupSchema.safeParse(await req.json());
    if (!parsed.success) return Response.json({ error: 'Invalid input' }, { status: 400 });

    const { name, email, password } = parsed.data;
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return Response.json({ error: 'Email exists' }, { status: 409 });

    const firstUser = (await prisma.user.count()) === 0;
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: await hash(password, 12),
        role: firstUser ? 'ADMIN' : 'MEMBER',
      },
    });

    return Response.json({ id: user.id, role: user.role }, { status: 201 });
  } catch {
    return Response.json({ error: 'Bad request' }, { status: 400 });
  }
}
