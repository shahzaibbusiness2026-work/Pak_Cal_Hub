import { unstable_cache } from 'next/cache';
import { fetchLiveFuel } from './sync/live/fuelLive';
import { LIVE_RATES_FALLBACKS } from './sync/live/liveRatesPayload';

const cachedFuel = unstable_cache(() => fetchLiveFuel(), ['fuel-page-prices'], { revalidate: 1800 });

/** Latest prices, or the dated saved reference when the feed is unavailable. */
export async function loadFuelPrices(): Promise<{ petrol: number; diesel: number; date: string }> {
  try {
    const live = await cachedFuel();
    return { petrol: live.petrol, diesel: live.diesel, date: live.effectiveDate };
  } catch {
    return { petrol: LIVE_RATES_FALLBACKS.petrol, diesel: LIVE_RATES_FALLBACKS.diesel, date: '2026-11-05' };
  }
}
