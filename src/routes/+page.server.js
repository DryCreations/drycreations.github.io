import { posts } from '$lib/server/posts.js';

export const load = () => ({ recent: posts.slice(0, 4) });
