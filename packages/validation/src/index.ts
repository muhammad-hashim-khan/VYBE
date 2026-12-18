import { z } from 'zod';

export const usernameSchema = z
  .string()
  .min(3, 'Username must be at least 3 characters')
  .max(30, 'Username must be at most 30 characters')
  .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores');

export const createPostSchema = z.object({
  caption: z.string().min(1, 'Caption is required').max(2200, 'Caption is too long'),
  allowCollab: z.boolean().default(true),
});

export * from './auth/login.schema';
export * from './auth/signup.schema';
export * from './auth/password.schema';

export type CreatePostInput = z.infer<typeof createPostSchema>;
