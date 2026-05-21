import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

import { HttpError } from '@/exceptions/http.error';

export const errorMiddleware = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(message);

  if (err instanceof ZodError) {
    return res.status(400).json({
      message: `Validation error! ${err.issues[0]?.message ?? 'Invalid input'}`,
      errors: err.issues
    });
  }

  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  res.status(500).json({
    message: process.env['DEBUG'] ? message : 'Oops, something went wrong! Try again later.'
  });
};
