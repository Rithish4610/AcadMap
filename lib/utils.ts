export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
}

export function pluralize(value: number, noun: string) {
  return `${value} ${noun}${value === 1 ? '' : 's'}`;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function classNames(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(' ');
}

export function placeholderImage(label: string, width = 800, height = 500) {
  const escaped = label.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#1f2937"/><text x="50%" y="48%" text-anchor="middle" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="36">${escaped}</text><text x="50%" y="62%" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="18">College photo unavailable</text></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export function randomCollegeImage(label: string, width = 800, height = 500) {
  // Use Unsplash source to return a reasonably relevant random campus image.
  // We include the college name's first word as a hint to the query to bias results.
  const hint = (label || 'college').split(' ')[0];
  return `https://source.unsplash.com/${width}x${height}/?college,university,campus,${encodeURIComponent(hint)}`;
}
