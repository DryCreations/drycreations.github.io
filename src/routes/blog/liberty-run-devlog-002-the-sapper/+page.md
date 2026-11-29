---
title: "Devlog #002: The Sapper"
date: "2026-11-15"
author: "Hayden Mankin"
categories: ["Liberty Run", "Devlog"]
excerpt: ""
original: "https://drycreations.itch.io/liberty-run/devlog/1789909/devlog-002-the-sapper"
image: "/blog/liberty-run-devlog-002-the-sapper/01.webp"
thumb: "/blog/liberty-run-devlog-002-the-sapper/thumb.webp"
imageWidth: 1280
imageHeight: 720
imageAlt: "The New Run screen with The Sapper picked"
---

<p>Hey, Dry again. Last time was the Bulwark, the character that keeps your stones alive. This time it’s the opposite one.</p>
<h2>The Sapper</h2>
<p><strong>The Sapper</strong> starts with Mine Stones and Collapse Stones, and demolition stones and relics come up more often through the run. Where the Bulwark adds liberties, the Sapper skips liberties altogether. Its stones don’t capture anything. They <strong>destroy</strong>.</p>
<p><img src="/blog/liberty-run-devlog-002-the-sapper/01.webp" alt="The New Run screen with The Sapper picked" width="1280" height="720" loading="lazy" />
<em>The Sapper isn’t in the demo, but some of its stones are.</em></p>
<p>The difference matters. A captured stone goes to whoever took it. A destroyed stone is just gone, and nobody keeps it.</p>
<p><img src="/blog/liberty-run-devlog-002-the-sapper/02.webp" alt="The cards of Mine, Collapse, Detonation and Sinkhole Stones" width="499" height="1041" loading="lazy" />
<em>Four of the Sapper’s stones. Let’s go through them.</em></p>
<h2>Mine Stone</h2>
<p><strong>When an enemy stone is placed next to it: destroys both.</strong></p>
<p>You don’t play a Mine to take anything. You play it on the point your opponent needs, and now they can’t have it without losing the stone they spend on it. It’s a one for one trade that you get to pick the place for.</p>
<p><video src="/blog/liberty-run-devlog-002-the-sapper/03.mp4" aria-label="A Mine Stone on the board, and a white stone played next to it" autoplay loop muted playsinline controls></video>
<em>White steps next to it anyway. Both stones are gone.</em></p>
<h2>Collapse Stone</h2>
<p><strong>Placed: destroys every enemy stone next to it, then itself.</strong></p>
<p>No liberties to count. Anything of theirs touching it goes. The best place I’ve found for it is a ko. Normally with ko you have to play somewhere else before you can take it back. Or you drop a Collapse Stone into the ko and there’s no ko left to fight over.</p>
<p><video src="/blog/liberty-run-devlog-002-the-sapper/04.mp4" aria-label="White takes it and triggers ko, and Black answers with a Collapse Stone in the ko itself" autoplay loop muted playsinline controls></video>
<em>White takes a stone and triggers ko. Black doesn’t bother with another threat. Four stones for one.</em></p>
<h2>Detonation Stone</h2>
<p><strong>Captured: destroys every enemy stone next to it.</strong></p>
<p>This one is a bit backwards compared to other stones: you want it to be captured. So play it where it will be. Here I take trigger ko with it. White takes it back, and that capture sets it off. The actual AI might avoid this if it sees alternatives. It is currently roughly a Monte Carlo Tree Search, so it is looking ahead at what will happen to the board for each move, it’s aware of what special stones will do because of this.</p>
<p><video src="/blog/liberty-run-devlog-002-the-sapper/05.mp4" aria-label="Black takes a ko with a Detonation Stone, White captures it, and the white stones around it are destroyed" autoplay loop muted playsinline controls></video>
<em>White takes the bait. The stone that captured it goes too, and that whole side of the board opens up.</em></p>
<p>It’s a common stone, so you’ll see a lot of them. Your opponents carry them too. If a lone stone is sitting in atari looking free, read its description first.</p>
<h2>Sinkhole Stone</h2>
<p><strong>Placed: removes every empty point next to it.</strong></p>
<p>Not the stones, the board. The points are gone for the rest of the match, for both of you. Play it beside a group and that group has fewer liberties forever, because the liberties don’t exist anymore.</p>
<h2>Relics that like a mess</h2>
<p><strong>Ash Jar</strong> gives you 0.5 komi every time an enemy stone is destroyed, so that Collapse in the ko above is worth 2 points on top of the stones. <strong>Kiln</strong> draws you 2 stones whenever one of yours is destroyed, and a Collapse Stone destroys itself, so every Collapse you play refills your hand.</p>
<p>My intent with draw cards is to keep your hand stocked and help you retain special stones in hand, fish for more, work with effects that rely on hand size, or help keep up the pace in games like Scramble where turns no longer exist.</p>
<h2>The shop</h2>
<p>Between fights you’ll pass a shop. Everything is paid for in plain stones, the same ones you play, so every purchase makes your bag a little thinner.</p>
<p><img src="/blog/liberty-run-devlog-002-the-sapper/06.webp" alt="The shop: stones, relics and services" width="1280" height="720" loading="lazy" />
<em>Stones on the left, relics on the right, services along the bottom.</em></p>
<p>Services are where a build comes together. You can remove a stone you don’t want, sell one, or pay to put an enchant on a stone you already have. A Sapper bag with a few plain stones removed draws its Mines a lot sooner.</p>
<h2>Not in the demo</h2>
<p>One you can’t pick up in the demo: the <strong>Bomb Stone</strong>. Placed: lights a 2-turn fuse. When it goes, it destroys every stone in its row and column. Yours too.</p>
<p><video src="/blog/liberty-run-devlog-002-the-sapper/07.mp4" aria-label="A Bomb Stone placed in a white wall, a short fuse, and its row and column cleared" autoplay loop muted playsinline controls></video>
<em>Two turns to get your own stones out of the way.</em></p>
<h2>Watch them play</h2>
<p>I also recorded a few full matches of the computer players against each other, with different characters, strengths and board shapes. Nobody is steering. It’s a good look at what the stones do when both sides are trying.</p>
<iframe class="video" loading="lazy" title="Embedded video" width="560" height="315" src="https://www.youtube.com/embed/hunIIAg0EEk" frameborder="0" allowfullscreen></iframe>
<p>Thanks for reading, and feel free to try the demo!</p>
