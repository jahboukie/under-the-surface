/**
 * Utility: Number, currency, and percentage formatters
 */

export function formatCurrency(amount, currency = 'USD') {
  const absAmount = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  
  if (absAmount >= 1000000) {
    return `${sign}${getCurrencySymbol(currency)}${(absAmount / 1000000).toFixed(1)}M`;
  }
  if (absAmount >= 1000) {
    return `${sign}${getCurrencySymbol(currency)}${(absAmount / 1000).toFixed(1)}K`;
  }
  return `${sign}${getCurrencySymbol(currency)}${absAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function formatCurrencyFull(amount, currency = 'USD') {
  const sign = amount < 0 ? '-' : '';
  return `${sign}${getCurrencySymbol(currency)}${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function formatPercent(value, decimals = 1) {
  return `${value.toFixed(decimals)}%`;
}

export function formatScore(value) {
  return Math.round(value).toString();
}

export function getCurrencySymbol(code) {
  const symbols = {
    USD: '$', EUR: '€', GBP: '£', CAD: 'C$', AUD: 'A$',
    JPY: '¥', CHF: 'CHF ', CNY: '¥', INR: '₹', BRL: 'R$',
    MXN: 'MX$', KRW: '₩', SGD: 'S$', HKD: 'HK$', SEK: 'kr',
    NOK: 'kr', DKK: 'kr', NZD: 'NZ$', ZAR: 'R', AED: 'AED ',
    SAR: 'SAR ', NGN: '₦', KES: 'KSh', GHS: 'GH₵',
    JMD: 'J$', TTD: 'TT$', BBD: 'BD$',
  };
  return symbols[code] || `${code} `;
}

export function getScoreColor(score) {
  if (score >= 75) return 'var(--color-surface)';
  if (score >= 45) return 'var(--color-below-surface)';
  return 'var(--color-deep)';
}

export function getTierLabel(tier) {
  const labels = {
    surface: 'Automate Now',
    belowSurface: 'Augment / Pilot',
    deep: 'Keep Human',
  };
  return labels[tier] || tier;
}

export function getTierEmoji(tier) {
  const emojis = { surface: '🟢', belowSurface: '🟡', deep: '🔴' };
  return emojis[tier] || '';
}
