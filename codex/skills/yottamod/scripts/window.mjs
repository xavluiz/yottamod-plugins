import { pathToFileURL } from 'node:url';

// Clock-only helper: no database, environment mutation, network or credentials.
export function briefingWindow(mode = 'today', timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone, now = Date.now()) {
  if (mode === 'week') mode = 'weekly';
  if (!['today', 'yesterday', 'weekly', 'month'].includes(mode) || !Number.isFinite(now)) throw Error('Invalid briefing window');
  const formatter = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const key = time => {
    const p = Object.fromEntries(formatter.formatToParts(time).map(p => [p.type, p.value]));
    return `${p.year}-${p.month}-${p.day}`;
  };
  const today = key(now), date = Date.parse(today + 'T00:00:00Z');
  const mondayOffset = (new Date(date).getUTCDay() + 6) % 7;
  const startDay = mode === 'month' ? today.slice(0, 8) + '01'
    : new Date(date - (mode === 'yesterday' ? 1 : mode === 'weekly' ? mondayOffset : 0) * 86400000).toISOString().slice(0, 10);
  const boundary = day => {
    let lo = Date.parse(day + 'T00:00:00Z') - 36 * 3600000, hi = lo + 72 * 3600000;
    while (hi - lo > 1) { const mid = Math.floor((lo + hi) / 2); if (key(mid) < day) lo = mid; else hi = mid; }
    return hi;
  };
  return { timeZone, since: new Date(boundary(startDay)).toISOString(), until: new Date(mode === 'yesterday' ? boundary(today) : now).toISOString() };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { console.log(JSON.stringify(briefingWindow(process.argv[2], process.argv[3]))); }
  catch { console.error('Use today, yesterday, week or month and a valid IANA timezone.'); process.exitCode = 1; }
}
