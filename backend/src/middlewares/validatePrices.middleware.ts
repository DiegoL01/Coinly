import type { Request, Response, NextFunction } from 'express';

export const validatePricesQuery = (
  req: Request,
  _: Response,
  next: NextFunction
) => {
  const { ids, currencies } = req.query;

  if (!ids || !currencies) {
    return next(
      new Error('Los parámetros ids y currencies son obligatorios')
    );
  }

  next();
};
