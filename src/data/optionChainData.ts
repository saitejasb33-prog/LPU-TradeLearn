import { OptionChainData, OptionStrike } from '../types';

export function generateOptionChain(symbol: string, underlyingPrice: number): OptionChainData {
  const isNifty = symbol.includes('NIFTY') && !symbol.includes('BANK');
  const strikeInterval = isNifty ? 50 : 100;
  const atmStrike = Math.round(underlyingPrice / strikeInterval) * strikeInterval;

  const strikes: OptionStrike[] = [];
  const strikesCount = 11; // 5 ITM, 1 ATM, 5 OTM
  const halfCount = Math.floor(strikesCount / 2);

  for (let i = -halfCount; i <= halfCount; i++) {
    const strike = atmStrike + i * strikeInterval;
    const isATM = strike === atmStrike;

    // Call pricing math approximation (Black-Scholes inspired)
    const callIntrinsic = Math.max(0, underlyingPrice - strike);
    const putIntrinsic = Math.max(0, strike - underlyingPrice);
    const timeValue = Math.max(12, 140 - Math.abs(i) * 20);

    const callLtp = Math.round((callIntrinsic + timeValue) * 10) / 10;
    const putLtp = Math.round((putIntrinsic + timeValue) * 10) / 10;

    const callOi = Math.floor((120000 - Math.abs(i) * 12000) * (0.8 + Math.random() * 0.4));
    const putOi = Math.floor((110000 - Math.abs(i) * 11000) * (0.8 + Math.random() * 0.4));

    strikes.push({
      strikePrice: strike,
      isATM,
      call: {
        ltp: callLtp,
        change: Math.round((Math.random() * 20 - 9) * 10) / 10,
        volume: Math.floor(callOi * 0.3),
        oi: callOi,
        iv: Math.round((13.5 + Math.random() * 2) * 10) / 10
      },
      put: {
        ltp: putLtp,
        change: Math.round((Math.random() * 20 - 9) * 10) / 10,
        volume: Math.floor(putOi * 0.3),
        oi: putOi,
        iv: Math.round((14.0 + Math.random() * 2) * 10) / 10
      }
    });
  }

  return {
    underlyingSymbol: symbol,
    underlyingPrice,
    expiryDate: 'Current Weekly Expiry — Thursday',
    strikes
  };
}
