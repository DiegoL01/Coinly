export interface CryptoPrice {
  id: string;
  currency: string;
  price: number;
  change24h: number;
}
export interface CryptoPricesResponse {
  [cryptoId: string]: {
    [currency: string]: CryptoPrice;
  };
}