import type { Request, Response, NextFunction } from 'express';
import { getCurrentPrices } from '../services/coingecko.service.js';

export const getPrices = async (req: Request, res: Response, next: NextFunction) => {
  console.log("llegue al controller de crypto _________________________________ ");
  
  const { ids, currencies } = req.query;
  console.log("query params ids : ", ids );
  console.log("query params currencies : ", currencies );
  
  try {
    const prices = await getCurrentPrices(
      (ids as string).split(','),
      (currencies as string).split(',')
    );

    res.json({
      success : true,
      data: prices
    });
  } catch (error) {
    next(error);
  }
};
