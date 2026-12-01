import { MarketDepthData, MarketDepthEntry } from '../types';

export function generateMarketDepth(symbol: string, lastPrice: number): MarketDepthData {
  const tickSize = symbol.includes('NIFTY') ? 0.05 : 0.05;
  const spreadTicks = 1;
  const spread = tickSize * spreadTicks;

  const bids: MarketDepthEntry[] = [];
  const asks: MarketDepthEntry[] = [];

  let totalBuyQty = 0;
  let totalSellQty = 0;

  for (let i = 0; i < 5; i++) {
    const bidPrice = Math.round((lastPrice - (i + 1) * tickSize) * 100) / 100;
    const bidQty = Math.floor(Math.random() * 2400) + 600;
    const bidOrders = Math.floor(Math.random() * 25) + 3;
    totalBuyQty += bidQty;
    bids.push({ price: bidPrice, quantity: bidQty, orders: bidOrders });

    const askPrice = Math.round((lastPrice + (i + 1) * tickSize) * 100) / 100;
    const askQty = Math.floor(Math.random() * 2400) + 600;
    const askOrders = Math.floor(Math.random() * 25) + 3;
    totalSellQty += askQty;
    asks.push({ price: askPrice, quantity: askQty, orders: askOrders });
  }

  return {
    symbol,
    lastPrice,
    bids,
    asks,
    totalBuyQty,
    totalSellQty,
    spread
  };
}
