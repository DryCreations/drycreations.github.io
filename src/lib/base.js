// The site's base path without a trailing slash ('' when served from the root).
// SvelteKit 3 dropped the `base` export, so it is derived from resolve('/').
import { resolve } from '$app/paths';

export const base = resolve('/').replace(/\/$/, '');
