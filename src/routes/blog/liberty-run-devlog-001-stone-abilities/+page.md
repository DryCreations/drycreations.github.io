---
title: "Devlog #001: Stone Abilties"
date: "2026-11-12"
author: "Hayden Mankin"
categories: ["Liberty Run", "Devlog"]
excerpt: ""
original: "https://drycreations.itch.io/liberty-run/devlog/1774143/devlog-001-stone-abilties"
image: "/blog/liberty-run-devlog-001-stone-abilities/01.webp"
thumb: "/blog/liberty-run-devlog-001-stone-abilities/thumb.webp"
imageWidth: 1280
imageHeight: 720
imageAlt: "A black pair on its last liberty, a Bolster Stone in hand"
---

<p>Hey, Dry again. Last time I said this post would be about either the shaders or the mechanics. Nobody has noticed me yet, so I picked: a bit more about the mechanics for now.</p>
<h2>A quick summary for those just finding this</h2>
<p>Every stone has liberties: the empty points next to it. Stones of one color that touch share theirs as a group. A group with one liberty left is in atari, and at zero it’s captured. That’s most of Go, and it’s the number nearly every special stone in <strong>Liberty Run</strong> pokes at. (The name isn’t subtle.)</p>
<h2>One line of text</h2>
<p>You draw stones from your bag and play them from your hand, one stone a turn (most of the time). I tried to write every stone’s effect as “Trigger: Effect”. The trigger is when it happens, like <strong>Placed</strong> (the moment it goes down), <strong>When its group is in atari</strong> or <strong>When it captures</strong>. The effect is what it does, like reducing the liberties of a group next to it, or redrawing your hand.</p>
<p><img src="/blog/liberty-run-devlog-001-stone-abilities/01.webp" alt="A black pair on its last liberty, a Bolster Stone in hand" width="1280" height="720" loading="lazy" />
<em>Atari. The red 1 is the pair’s last liberty, and the stone in my hand says what it will do about it.</em></p>
<h2>The Bulwark</h2>
<p>A run starts by picking a character, which is really a starting set of stones. It also changes what drops through the run: stones and relics that fit the character come up more often. The Wanderer is the most basic one. You start with plain stones and nothing is weighted. <strong>The Bulwark</strong> starts with 2 Bolster Stones and 2 Sentinel Stones, and I’d say it’s been the easiest one to use (and the most useful for folks who misplay and need to recover).</p>
<p><img src="/blog/liberty-run-devlog-001-stone-abilities/02.webp" alt="The New Run screen with The Bulwark picked" width="1280" height="720" loading="lazy" />
<em>There are ten characters total for now. This one helps most with defense.</em></p>
<p><strong>Bolster Stone.</strong> Placed: your stones next to it become Bolstered. A Bolstered stone gives its group 1 more liberty for as long as the Bolster Stone stays on the board. In the picture above I play it on the pair’s last liberty, and a group that was one move from dying has three.</p>
<p><img src="/blog/liberty-run-devlog-001-stone-abilities/03.webp" alt="The same board after the Bolster Stone is played" width="1280" height="720" loading="lazy" />
<em>Same group, one stone later. From 1 liberty to 3, even though there are only 2 open points next to the group.</em></p>
<p><strong>Sentinel Stone.</strong> This one waits. When its group is in atari, its group gets 1 more liberty for good. You play it early, forget about it, and the capture your opponent was counting on doesn’t happen.</p>
<p>Neither stone wins anything on its own. They buy you a move, and in Go a move is a lot. The opponents bring their own bags too, and you’ll run into counters that take liberties away from your groups as well.</p>
<p>Here is a short exchange with both. White plays a Keen stone next to my pair, which makes it Pressed: 1 fewer liberty while the Keen stone stays. That puts the pair in atari. My Bolster Stone gets the liberties back and leaves one of their stones in atari instead. They keep pushing, and I take it.</p>
<p><video src="/blog/liberty-run-devlog-001-stone-abilities/04.mp4" aria-label="A few turns: White’s Keen stone presses a black pair into atari, a Bolster Stone answers, and Black captures a stone" autoplay loop muted playsinline controls></video>
<em>If you watch closely here you can see opposing modifiers (Bolstered vs. Pressed) countering eachother.</em></p>
<p>Since the Bulwark’s drops lean towards defensive stones, these are a few of the stones you’ll see more of on a Bulwark run:</p>
<p><img src="/blog/liberty-run-devlog-001-stone-abilities/05.webp" alt="The cards of Sentinel, Keep, Warden and Undying Stones" width="1536" height="210" loading="lazy" />
<em>Sentinel, Keep, Warden and an Undying stone.</em></p>
<h2>What’s next</h2>
<p>I’ll probably keep talking about mechanics in the next post, likely a couple more stones. Here is one that isn’t in the demo. The <strong>Atlas Stone</strong> is a rare one that <strong>The Pathfinder</strong> sees more of, and it makes the board bigger. Placed: new Fertile points appear around it where the board has none, and you gain 0.5 komi per new point. A Fertile point is worth 2 points to whoever ends up with it.</p>
<p><video src="/blog/liberty-run-devlog-001-stone-abilities/06.mp4" aria-label="An Atlas Stone played on the edge of the board, and three new points growing out past it" autoplay loop muted playsinline controls></video>
<em>Played on the edge, so the board grows past it. Three new points and 1.5 komi, and now there’s more board to fight over.</em></p>
<p>And one that is in the demo, if you can find it: the <strong>Row Rift Stone</strong>. Placed: removes its row, stones and all.</p>
<p><video src="/blog/liberty-run-devlog-001-stone-abilities/07.mp4" aria-label="A Row Rift Stone played into a white wall, and the whole row disappearing" autoplay loop muted playsinline controls></video>
<em>White built a wall across the middle. Now there’s no middle.</em></p>
<p>Pardon the “Your Turn” sticker on the GIFs. This is in multi-seat mode where each player uses the same computer so the AI doesn’t take a turn automatically. It was just easier to set up the recorded matches this way. The “Your Turn” sticker normally shows on your actual turn only.</p>
<p>I think I came up with a really interesting twist on the deck-building as well. You’ll pick up stones, lose stones, or enchant them throughout a run at events or after battles, just like Slay the Spire. But if you’re not careful, enemies can take or destroy your stones. You can also capture enemy stones and keep them for the rest of the run (or until you lose them in another fight). Plain stones can be spent at shops too, so you’ll want to stock up. Be careful not to overspend, though. You’ll be forced to pass if you have no stones left to play.</p>
<p>Thanks for reading, and feel free to try the demo!</p>
