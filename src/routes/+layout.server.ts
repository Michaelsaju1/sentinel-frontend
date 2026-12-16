// This file was developed with the assistance of Claude Code and Opus 4.6.
import type { LayoutServerLoad } from './$types';
import { apiFetch } from '#lib/server/api.ts';

type Stats = NonNullable<App.PageData['stats']>;

export const load: LayoutServerLoad = async ({ fetch, url }) => {
	const labels = url.searchParams.get('labels') ?? 'naive';

	try {
		const [health, stats] = await Promise.all([
			apiFetch<{ status: string; database: string; timestamp: string }>('/api/health', fetch),
			apiFetch<Stats>(`/api/stats?labels=${labels}`, fetch).catch(() => null)
		]);
		return { health, stats, labels };
	} catch {
		return {
			health: { status: 'offline', database: 'disconnected', timestamp: new Date().toISOString() },
			stats: null,
			labels
		};
	}
};
