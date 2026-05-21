import { z } from 'zod';

export const getByIdValidator = z.object({
  id: z.string().min(1)
});
