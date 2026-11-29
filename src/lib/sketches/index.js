// The site's background sketches, by name. To add one: write src/lib/sketches/<name>.js exporting a
// function (p, el, options) that draws into `el` with the theme's colours, then list it here.
// A post can ask for one with `sketch: "<name>"` in its frontmatter; it shows as a banner.
import { automata } from './automata.js';
import { branches } from './branches.js';
import { polygons } from './polygons.js';
import { waves } from './waves.js';

export const sketches = { automata, branches, polygons, waves };

// The footer picks one per page from the page's address, so a page always gets the same sketch.
export function sketchFor(path) {
	const all = Object.values(sketches);
	return all[[...path].reduce((sum, c) => sum + c.charCodeAt(0), 0) % all.length];
}
