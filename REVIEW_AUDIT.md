# Production Audit Notes

## Critical/Important Fixes Applied
- Enforced membership-based project/task scoping across read APIs.
- Protected dashboard and kanban APIs with authenticated session checks.
- Hardened task PATCH route with role-aware strict Zod schemas.
- Restricted signup role assignment: first user `ADMIN`, subsequent users `MEMBER`.
- Added `SessionProvider` integration in root layout providers.
- Added Prisma migration artifacts and performance indexes.
- Updated README with Railway deploy and RBAC behavior.
