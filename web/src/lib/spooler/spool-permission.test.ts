import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (path: string) => readFileSync(resolve(import.meta.dirname, path), 'utf8');

describe('changing spools is only offered with filament.manage', () => {
	it('hides adding and removing on the Spools page', () => {
		const page = read('../../routes/spools/+page.svelte');
		expect(page).toContain("const canManage = $derived(live.perms.includes('filament.manage'))");
		expect(page).toContain("{#if live.enabled('spoolman') && canManage}<Button");
		expect(page).toContain('onremove={canManage ? remove : undefined}');
		expect(read('./SpoolGroup.svelte')).toContain('{#if onremove}<Button');
	});

	it('hides the ledger actions', () => {
		const card = read('./LedgerCard.svelte');
		expect(card).toContain("const canManage = $derived(live.perms.includes('filament.manage'))");
		expect(card).toContain('{#if !canManage}');
	});

	it('disables every spool picker on the printer card', () => {
		const card = read('./PrinterCard.svelte');
		expect(card).toContain("const canPickSpool = $derived(spoolman && live.perms.includes('filament.manage'))");
		expect(card.match(/disabled=\{!canPickSpool\}/g)).toHaveLength(3);
	});
});
