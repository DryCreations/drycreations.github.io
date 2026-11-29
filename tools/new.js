// Creates a new post or project folder with its frontmatter filled in.
//   npm run new-post -- "My post title"
//   npm run new-project -- "My project"
import fs from 'node:fs';
import path from 'node:path';

const [type, ...words] = process.argv.slice(2);
const title = words.join(' ').trim();
if (!['post', 'project'].includes(type) || !title) {
	console.error('Usage: npm run new-post -- "Title"   or   npm run new-project -- "Title"');
	process.exit(1);
}

const slug = title
	.toLowerCase()
	.replace(/[^a-z0-9]+/g, '-')
	.replace(/^-|-$/g, '');
const folder = type === 'post' ? 'blog' : 'projects';
const dir = path.join('src', 'routes', folder, slug);
if (fs.existsSync(dir)) {
	console.error(`${dir} already exists.`);
	process.exit(1);
}

const frontmatter =
	type === 'post'
		? `title: ${JSON.stringify(title)}
date: "${new Date().toISOString().slice(0, 10)}"
author: "Hayden Mankin"
categories: []
excerpt: ""`
		: `template: project
title: ${JSON.stringify(title)}
kind: "Tools"
order: 99
blurb: ""
links: []`;

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, '+page.md'), `---\n${frontmatter}\n---\n\n`);
console.log(`Created ${path.join(dir, '+page.md')}. Its images go in static/${folder}/${slug}/.`);
