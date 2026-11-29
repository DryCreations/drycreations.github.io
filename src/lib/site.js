// Everything the site says about itself lives here, so pages stay free of copy.

export const site = {
	title: 'DryCreations',
	person: 'Hayden Mankin',
	url: 'https://drycreations.github.io',
	description: 'Hayden Mankin, a.k.a. Dry. Teaching, photography, generative art and games.'
};

export const nav = [
	{ label: 'Home', href: '/' },
	{ label: 'Blog', href: '/blog/' },
	{ label: 'Art', href: '/art/' },
	{ label: 'Photos', href: '/photos/' },
	{ label: 'Projects', href: '/projects/' },
	{ label: 'About', href: '/about/' }
];

// Profiles, not contact details.
export const elsewhere = [
	{ label: 'Instagram', href: 'https://www.instagram.com/drycreations.png/' },
	{ label: 'GitHub', href: 'https://github.com/DryCreations' },
	{ label: 'itch.io', href: 'https://drycreations.itch.io/' }
];

// Home page. The sentences are Hayden's own, from his itch.io and old site.
export const home = {
	brief: ['Teacher', 'Photographer', 'Generative artist'],
	bio: [
		"Hey there, I'm Hayden Mankin, but you can call me Dry.",
		'I teach CTE courses at a high school, but I love to take time to create things outside of work when I have the chance. Right now my big focuses are on photography, zines, and games.',
		'I also have a big passion for generative artwork.'
	]
};

// About page, section by section. Also Hayden's own words.
export const about = [
	{
		title: 'About me',
		text: [
			"Hey there, I'm DryCreations, but you can call me Dry. I've been passionate about programming since I was a kid, and I've always had a soft spot for roguelike-style games. Currently, I'm working on a couple projects in Godot."
		]
	},
	{
		title: 'Interests',
		text: [
			"I teach CTE courses at a high school, but I love to take time to create things outside of work when I have the chance. Right now my big focuses are on photography, zines, and games. I'm a big fan of summer camps and serve as the head of the STEM department at a sleepaway camp."
		]
	},
	{
		title: 'Education',
		text: [
			"I have my undergraduate degree in computer science, and I'm working on my master's degree in educational studies. I'm deeply passionate about the intersection of technology and education."
		]
	},
	{
		title: 'Generative art',
		text: ['I also have a big passion for generative artwork.'],
		link: {
			label: 'On the cover: Voronoi diagrams and generative art',
			href: 'https://chalkdustmagazine.com/regulars/on-the-cover/on-the-cover-voronoi-diagrams-and-generative-art/'
		}
	}
];

// Writing published somewhere else. Listed in the blog by date.
export const published = [
	{
		title: 'On the cover: Voronoi diagrams and generative art',
		date: '2025-03-17',
		excerpt: 'Hayden Mankin combines traditional art with randomness.',
		categories: ['Generative Art', 'Chalkdust issue 21'],
		href: 'https://chalkdustmagazine.com/regulars/on-the-cover/on-the-cover-voronoi-diagrams-and-generative-art/'
	}
];

// Projects page, grouped by `kind`. Blurbs are the descriptions Hayden gave each project.
// `cover` is optional: a 960px-wide image under static/projects/ and its height.
export const projects = [
	{
		title: 'Liberty Run',
		kind: 'Games',
		status: 'Demo out',
		blurb: 'A Go Rogue-Lite.',
		href: 'https://drycreations.itch.io/liberty-run',
		cta: 'Play on itch',
		cover: { src: '/projects/liberty-run.jpg', height: 449 }
	},
	{
		title: 'Dive',
		kind: 'Games',
		status: 'In progress',
		blurb: 'A dive bar simulation/management game. My main passion project.'
	},
	{
		title: 'BotsRL',
		kind: 'Games',
		blurb: 'Incomplete 7DRL 2025 Project.',
		href: 'https://drycreations.itch.io/botsrl',
		cta: 'Play on itch'
	},
	{
		title: 'Voronoi diagram generator',
		kind: 'Generative art',
		blurb: 'The sketch behind the cover of Chalkdust issue 21.',
		href: '/sketches/voronoi/index.html',
		cta: 'Run it',
		cover: { src: '/projects/voronoi.jpg', height: 411 }
	},
	{
		title: 'pxt-scene-manager',
		kind: 'Teaching',
		blurb: 'A MakeCode project.',
		href: 'https://drycreations.github.io/pxt-scene-manager/',
		cta: 'Open'
	},
	{
		title: 'grading-cli',
		kind: 'Teaching',
		blurb: 'Auto grading cli for use with github classroom.',
		href: 'https://github.com/DryCreations/grading-cli',
		cta: 'Source'
	},
	{
		title: 'magister',
		kind: 'Teaching',
		blurb: 'A tool for managing Github Classrooms.',
		href: 'https://github.com/DryCreations/magister',
		cta: 'Source'
	},
	{
		title: 'Camp Scoreboard',
		kind: 'Tools',
		blurb: 'A quick vibe coded scoreboard for use at a summer camp.',
		href: 'https://github.com/DryCreations/camp-scoreboard',
		cta: 'Source'
	},
	{
		title: 'Camp Relay Map',
		kind: 'Tools',
		blurb: 'Local-network relay race board for Apache relay events.',
		href: 'https://github.com/DryCreations/camp-relay-map',
		cta: 'Source'
	},
	{
		title: 'Manga Reader',
		kind: 'Tools',
		blurb: 'A manga reader that uses the mangadex api.',
		href: 'https://github.com/DryCreations/manga-reader',
		cta: 'Source'
	},
	{
		title: 'screenshot-workflow',
		kind: 'Tools',
		blurb:
			'This workflow will run a local server in a GitHub action, take screenshots using Playwright, upload those screenshots to Imgur, and post them as a comment on an issue or pull request.',
		href: 'https://github.com/DryCreations/screenshot-workflow',
		cta: 'Source'
	}
];
