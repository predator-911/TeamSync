import { compare } from 'bcryptjs';
import { NextAuthOptions, getServerSession } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { prisma } from './prisma';
export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  providers: [Credentials({ name: 'Credentials', credentials: { email: {}, password: {} }, async authorize(c) { if (!c?.email || !c?.password) return null; const user = await prisma.user.findUnique({ where: { email: c.email } }); if (!user) return null; const ok = await compare(c.password, user.password); if (!ok) return null; return { id: user.id, email: user.email, name: user.name, role: user.role }; } })],
  callbacks: { jwt({ token, user }) { if (user) token.role = (user as { role: string }).role; return token; }, session({ session, token }) { if (session.user) { session.user.id = token.sub ?? ''; (session.user as { role?: string }).role = token.role as string; } return session; } }
};
export const getAuthSession = () => getServerSession(authOptions);
