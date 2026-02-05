import { Router } from 'express';
import { getPrices } from '../controllers/crypto.controller.js';
import {validatePricesQuery} from '../middlewares/validatePrices.middleware.js';

const router = Router();
console.log('Crypto routes cargadas________________________________ ');

router.get('/prices', validatePricesQuery, getPrices);

export default router;
