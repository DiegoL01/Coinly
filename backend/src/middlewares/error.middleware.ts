import type { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: Error,
  _: Request,
  res: Response,
  __: NextFunction
) => {
  console.error('Error global:', err.message);

  res.status(500).json({
    success: false,
    message: err.message || 'Error interno del servidor'
  });
};
