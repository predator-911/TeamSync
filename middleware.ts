export { default } from 'next-auth/middleware';

export const config = {
  matcher: ['/dashboard/:path*', '/api/projects/:path*', '/api/tasks/:path*', '/api/comments/:path*', '/api/dashboard/:path*', '/api/kanban/:path*'],
};
