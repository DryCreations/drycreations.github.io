// The site's background sketches, by name. To add one: write src/lib/sketches/<name>.js exporting a
// function (s, options) that returns { fps, draw } (see runtime.js), then list it here.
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
