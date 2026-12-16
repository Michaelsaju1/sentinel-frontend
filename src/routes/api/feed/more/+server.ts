// This file was developed with the assistance of Claude Code and Opus 4.6.
import type { RequestHandler } from '@sveltejs/kit';
import { apiFetch } from '#lib/server/api.ts';

interface Feed {
	claims: Record<string, unknown>[];
	count: number;
}

export const GET: RequestHandler = async ({ url, fetch }) => {
	const limit = url.searchParams.get('limit') ?? '200';
	const offset = url.searchParams.get('offset') ?? '0';
	const label = url.searchParams.get('label');
	const labels = url.searchParams.get('labels') ?? 'naive';

	let query = `/api/feed?limit=${limit}&offset=${offset}&labels=${labels}`;
	if (label) query += `&label=${label}`;

	try {
		const result = await apiFetch<Feed>(query, fetch);
		return Response.json(result);
	} catch {
		return Response.json({ claims: [], count: 0 }, { status: 502 });
	}
};
