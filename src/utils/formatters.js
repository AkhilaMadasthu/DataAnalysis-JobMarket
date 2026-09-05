/**
 * Utility formatting functions for currency, percentages, and numbers
 */

export function formatSalaryLPA(amount, decimals = 2) {
  if (amount === undefined || amount === null || isNaN(amount) || amount === 0) {
    return '₹0 LPA';
  }
  const lpa = amount / 100000;
  return `₹${lpa.toFixed(decimals)} LPA`;
}

export function formatSalaryShort(amount) {
  if (!amount || isNaN(amount)) return '₹0';
  const lpa = amount / 100000;
  return `₹${lpa.toFixed(1)}L`;
}

export function formatSalaryINR(amount) {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '₹0';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num) {
  if (num === undefined || num === null || isNaN(num)) return '0';
  return new Intl.NumberFormat('en-IN').format(num);
}

export function formatPercent(value, decimals = 1) {
  if (value === undefined || value === null || isNaN(value)) return '0.0%';
  return `${Number(value).toFixed(decimals)}%`;
}

export function formatCompact(num) {
  if (num === undefined || num === null || isNaN(num)) return '0';
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
  return String(num);
}
