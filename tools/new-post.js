// Creates a new blog post. Usage: npm run new-post -- "My post title"
import fs from 'node:fs';
import path from 'node:path';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
	console.error('Give the post a title: npm run new-post -- "My post title"');
	process.exit(1);
}
const slug = title
	.toLowerCase()
	.replace(/[^a-z0-9]+/g, '-')
	.replace(/^-|-$/g, '');
const dir = path.join('src', 'routes', 'blog', slug);
if (fs.existsSync(dir)) {
	console.error(`${dir} already exists.`);
	process.exit(1);
}
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(
	path.join(dir, '+page.md'),
	`---
title: ${JSON.stringify(title)}
date: "${new Date().toISOString().slice(0, 10)}"
author: "Hayden Mankin"
categories: []
excerpt: ""
---

`
);
console.log(`Created ${path.join(dir, '+page.md')}. Put images for it in static/blog/${slug}/.`);
