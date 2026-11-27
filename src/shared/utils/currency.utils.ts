export function formatINR(value: number, includeDecimals = false): string {
  if (includeDecimals) {
    return '₹' + value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return '₹' + Math.round(value).toLocaleString('en-IN');
}

export function parseINR(valueStr: string): number {
  const cleaned = valueStr.replace(/[^0-9.]/g, '');
  return parseFloat(cleaned) || 0;
}

export default formatINR;
