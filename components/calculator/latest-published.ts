// DELIBERATE COPY of dashboard/lib/exchange-rate/latest-published.ts, like the rest of this
// folder: two repos, two deploys, no shared package. If the rule changes, it changes in both,
// and in `public.latest_published_rate` (dashboard migration 256), which is the third copy.
//
// THE RATE THIS PAGE USES IS THE LATEST ONE THE BCV HAS PUBLISHED. Owner's decision of
// 2026-12-11: «El input "Aplicar tasa BCV prevista para el [Fecha]", vamos a eliminarla, el
// sistema la aplicará automáticamente cuando está disponible, es decir el sistema siempre debe
// aplicar la última tasa actualizada disponible, el ajuste debe aplicar en todos los flujos
// (venta, pedidos, calculadora, abono, web, etc)». Asked whether that includes this public
// calculator: «Sí, también». Until that day the next rate was a checkbox, offered from Friday
// noon to Monday.
//
// The next rate replaces the one in force when it is newer and believable, with NO CAP on how far
// it moves: owner's decision of 2026-12-12, «sin tope». Until then a jump of more than 5 % was
// held back, a safety net of ours. A broken reading (2026-11-05: a euro of 1,006 where it was
// 1.006,xx, the thousands dot read as a decimal) is still refused, by what it is: a dollar under
// Bs. 100 or a euro outside 0.7 to 1.6 dollars, the dashboard's `rate-guard.ts` numbers.

const MIN_BS_PER_USD = 100;
const MIN_EUR_PER_USD = 0.7;
const MAX_EUR_PER_USD = 1.6;

export type RateInForce = { usd: number; eur: number; rateDate: string | null };
export type NextRate = { fecha: string; usd: number; eur: number };
export type LatestPublished = RateInForce & { fromNext: boolean };

function believable(usd: number, eur: number): boolean {
  const ratio = eur / usd;
  return usd >= MIN_BS_PER_USD && ratio >= MIN_EUR_PER_USD && ratio <= MAX_EUR_PER_USD;
}

export function latestPublishedRate(inForce: RateInForce, next: NextRate | null | undefined): LatestPublished {
  const usd = Number(inForce.usd);
  const eur = Number(inForce.eur);
  const held: LatestPublished = { usd, eur, rateDate: inForce.rateDate ?? null, fromNext: false };
  if (!next || !next.fecha) return held;
  const nextUsd = Number(next.usd);
  const nextEur = Number(next.eur);
  const usable =
    Number.isFinite(nextUsd) && Number.isFinite(nextEur) && nextUsd > 0 && nextEur > 0 && usd > 0 && eur > 0;
  if (!usable) return held;
  if (inForce.rateDate && next.fecha <= inForce.rateDate) return held;
  if (!believable(nextUsd, nextEur)) return held;
  return { usd: nextUsd, eur: nextEur, rateDate: next.fecha, fromNext: true };
}

// The same rule applied to what this page has: the rate in force (from `useBcvRate`) and the
// 90-day history, which already carries the next rate once the BCV has published it, dated with
// the day it comes into force.
//
// The EARLIEST of the newer days, not the last of the list: if two were ever there, the one that
// applies is the one that comes into force first. Same choice as the dashboard's resolver.
// `today` is only the fallback for a rate in force that carries no date of its own.
export function applyLatestPublished<T extends RateInForce>(
  inForce: T,
  history: { date: string; usd: number; eur: number }[],
  today: string,
): T {
  const since = inForce.rateDate ?? today;
  const next = history.filter((p) => p.date > since).sort((a, b) => a.date.localeCompare(b.date))[0];
  const latest = latestPublishedRate(
    { usd: inForce.usd, eur: inForce.eur, rateDate: inForce.rateDate },
    next ? { fecha: next.date, usd: next.usd, eur: next.eur } : null,
  );
  return latest.fromNext ? { ...inForce, usd: latest.usd, eur: latest.eur, rateDate: latest.rateDate } : inForce;
}
