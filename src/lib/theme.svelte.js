// Light or dark. Follows the system until the visitor picks one; the choice is remembered.
// app.html applies a remembered choice before the page paints, so there is no flash.

export const theme = $state({ value: '' });

export function initTheme() {
	theme.value =
		document.documentElement.dataset.theme ||
		(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

export function toggleTheme() {
	theme.value = theme.value === 'dark' ? 'light' : 'dark';
	document.documentElement.dataset.theme = theme.value;
	try {
		localStorage.setItem('theme', theme.value);
	} catch {
		// private windows may refuse storage; the choice then lasts for this page only
	}
}
