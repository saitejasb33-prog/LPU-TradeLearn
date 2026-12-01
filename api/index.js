export default function handler(req, res) {
  const url = req.url || '';
  res.setHeader('Content-Type', 'application/json');

  if (url.includes('/health') || url === '/api' || url === '/api/') {
    return res.status(200).json({
      status: 'healthy',
      app: 'LPU TradeLearn API Server',
      pricing: 'FREE FOR ALL USERS',
      timestamp: new Date().toISOString()
    });
  }

  if (url.includes('/plans')) {
    return res.status(200).json({
      plans: [
        {
          id: 'plan_pro_monthly',
          name: 'LPU TradeLearn PRO',
          code: 'PRO',
          amount: 40,
          currency: 'INR',
          billingCycle: 'MONTHLY',
          isActive: true,
          features: [
            'Advanced AI Trading Coach & Contextual Analysis',
            'Strategy Builder with Custom Automated Signal Testing',
            'Advanced Multi-Timeframe Backtesting Engine',
            'Advanced Analytics & Psychology Win-Loss Metrics',
            'Advanced Risk Analysis & Drawdown Protection Alerts'
          ]
        }
      ]
    });
  }

  if (url.includes('/bug-reports')) {
    return res.status(200).json({ success: true, message: 'Bug report received successfully' });
  }

  return res.status(404).json({ error: 'Endpoint handled by client application' });
}
