import axios from 'axios';
import { env } from '../config/env.js';
import type { CryptoPrice } from '../models/crypto.model.js';

const coingeckoClient = axios.create({
  baseURL: env.coingeckoApiUrl,
  timeout: 5000,
  headers: {
    'x-cg-pro-api-key': env.coingeckoApiKey,
  }
});

// metood to get coin data by id from coingecko 
// pendiente crear un type para la salida de este metodo
// pendiente controlar errores de la llamada 
export const getCurrentPrices = async (
  ids: string[],
  currencies: string[]
): Promise<CryptoPrice[]> => {
  console.log("llamando a coingecko desde el service _________________________________ ");

  //aqui quiero limpiar los ids y currencies 
const cleanIds = ids.map(id => id.trim().toLowerCase());
const cleanCurrencies = currencies.map(currency => currency.trim().toLowerCase());
console.log("clean ids : ", cleanIds  );
console.log("clean currencies : ", cleanCurrencies );

  try {
    const response = await coingeckoClient.get('/simple/price', {
      params: {
        ids: cleanIds.join(','),
        vs_currencies: cleanCurrencies.join(','),
        include_24hr_change: true
      }
    });

    console.log("respuesta de coingecko : ", response.data)
    
    const data = response.data;
    const result: CryptoPrice[] = [];

 // 1- Construir el resultado en el formato esperado 
 // 2- iterando sobre los ids y currencies solicitados
    for (const id of ids) {
      for (const currency of currencies) {
        result.push({
          id,
          currency,
          price: data[id][currency],
          change24h: data[id][`${currency}_24h_change`]
        });
      }
    }
    console.log("resultado formateado : ", result );
    return result;
  }
  catch (error: any) {
    console.error('Error fetching prices from CoinGecko:', error);
    throw new Error("Error al obtener respuesta de coinGecko");
  }
};
