import { page } from 'vite-plus/test/browser';
import { describe, expect, it } from 'vite-plus/test';
import 'vite-plus/test/matchers';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/+page.svelte', () => {
	it('should render h1', async () => {
		await render(Page);

		const heading = page.getByRole('heading', { level: 1 });
		// oxlint-disable-next-line typescript/await-thenable -- expect.element() polls asynchronously and returns a Promise at runtime; vite-plus@0.3.0 bundles Vitest 4 matcher types against Vitest 5
		await expect.element(heading).toBeInTheDocument();
	});
});
