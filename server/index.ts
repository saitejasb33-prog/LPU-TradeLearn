import 'dotenv/config';
import { serverApp } from './app';

const PORT = parseInt(process.env.PORT || '5000', 10);

serverApp.listen(PORT, '0.0.0.0', () => {
  console.log(`[TRADEMASTER API] Server running on http://0.0.0.0:${PORT}`);
  console.log(`[TRADEMASTER API] Launch plan: TRADEMASTER PRO at ₹40/month`);
  console.log(`[TRADEMASTER API] Payment mode: ${process.env.PAYMENT_MODE || 'test'}`);
});
