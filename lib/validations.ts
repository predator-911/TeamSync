import { TaskPriority, TaskStatus } from '@prisma/client';
import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(8).max(128),
});

export const projectSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().min(5).max(1500),
});

export const taskSchema = z.object({
  title: z.string().trim().min(2).max(200),
  description: z.string().trim().min(5).max(5000),
  dueDate: z.string().datetime(),
  projectId: z.string().cuid(),
  assignedUserId: z.string().cuid(),
  status: z.nativeEnum(TaskStatus).optional(),
  priority: z.nativeEnum(TaskPriority),
});

export const memberTaskPatchSchema = z
  .object({ status: z.nativeEnum(TaskStatus) })
  .strict();

export const adminTaskPatchSchema = z
  .object({
    title: z.string().trim().min(2).max(200).optional(),
    description: z.string().trim().min(5).max(5000).optional(),
    dueDate: z.string().datetime().optional(),
    assignedUserId: z.string().cuid().optional(),
    status: z.nativeEnum(TaskStatus).optional(),
    priority: z.nativeEnum(TaskPriority).optional(),
  })
  .strict();

export const commentSchema = z.object({
  taskId: z.string().cuid(),
  body: z.string().trim().min(1).max(500),
});
