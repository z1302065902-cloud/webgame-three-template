/** Demo paywall hooks — fill URLs per game */
export const PAY = {
  itchUrl: 'https://zsy2026.itch.io/',
  afdianUrl: 'https://afdian.com/a/zsy2026',
  demoHosts: ['localhost', '127.0.0.1', 'vercel.app', 'github.io'],
};

export function isDemoHost() {
  if (new URLSearchParams(location.search).get('full') === '1') return false;
  const h = location.hostname;
  return PAY.demoHosts.some((d) => h === d || h.endsWith(d));
}

export function wirePaywallLinks() {
  const itch = document.getElementById('pay-itch');
  const af = document.getElementById('pay-afdian');
  if (itch) itch.href = PAY.itchUrl;
  if (af) af.href = PAY.afdianUrl;
}
