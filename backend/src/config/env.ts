import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT || 3000,
  coingeckoApiUrl: process.env.COINGECKO_API_URL as string,
  coingeckoApiKey : process.env.COINGECKO_API_KEY as string,
};
