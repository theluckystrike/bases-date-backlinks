import { getObsidianMoment } from './obsidian-moment';

export interface DailyConfig { template: string; format: string }

/** Periodic Notes takes precedence only when its daily notes are enabled. */
export function dailyConfig(core: unknown, periodic: unknown): DailyConfig {
	const c = core && typeof core === 'object' && !Array.isArray(core) ? core as Record<string, unknown> : {};
	const p = periodic && typeof periodic === 'object' && !Array.isArray(periodic) ? periodic as Record<string, unknown> : {};
	const daily = p.daily && typeof p.daily === 'object' && !Array.isArray(p.daily) ? p.daily as Record<string, unknown> : {};
	const source = daily.enabled === true ? daily : c;
	const rawTemplate = typeof source.template === 'string' ? source.template.replace(/^\uFEFF/, '').trim().replace(/\\/g, '/') : '';
	const rawFormat = typeof source.format === 'string' ? source.format.replace(/^\uFEFF/, '').trim() : '';
	return {
		template: rawTemplate,
		format: rawFormat || 'YYYY-MM-DD',
	};
}

export function isDailyName(basename: string, format: string): boolean {
	if (typeof basename !== 'string' || typeof format !== 'string') return false;
	const cleanName = basename.replace(/^\uFEFF/, '').trim();
	const cleanFormat = format.replace(/^\uFEFF/, '').trim();
	if (!cleanName || !cleanFormat) return false;
	return getObsidianMoment()(cleanName, cleanFormat, true).isValid();
}
