---
title: "Devlog #000: Hello World"
date: "2026-10-27"
author: "Hayden Mankin"
categories: ["Liberty Run", "Devlog"]
excerpt: ""
original: "https://drycreations.itch.io/liberty-run/devlog/1733959/devlog-000-hello-world"
image: "/blog/liberty-run-devlog-000-hello-world/01.webp"
thumb: "/blog/liberty-run-devlog-000-hello-world/thumb.webp"
imageWidth: 1920
imageHeight: 1080
imageAlt: "Your bag on the run map"
---

<p>Hey, my name is Dry. I’m a high school teacher <em>(computer science, design, photography, yearbook, computer stuff)</em>, and in my spare time I’ve been working on a few projects. <strong>Liberty Run</strong>, a roguelike built around the game of Go, started as a smaller project because I wanted to finish something for once. It’s heavily inspired by Slay the Spire. This is the first devlog, and I want to share a bit as I gear up for a full launch before shifting back to my other passion project.</p>
<h3>Roguelite Deckbuilder Meets Go</h3>
<p>Every match is played on a Go board. You keep a bag of stones that acts as both your deck and your currency.</p>
<p>Most stones are plain. Some are special: some help you capture, some protect a group, some change the score more directly, and some interact with your opponent’s bag. Win a fight and you can add stones to your bag or pick up relics, then take that bag into the next fight.</p>
<p><img src="/blog/liberty-run-devlog-000-hello-world/01.webp" alt="Your bag on the run map" width="1920" height="1080" loading="lazy" />
<em>Your bag is your deck. Every stone you draw comes from here.</em></p>
<p><img src="/blog/liberty-run-devlog-000-hello-world/02.webp" alt="A hand of special stones mid-match" width="1920" height="1080" loading="lazy" />
<em>Mid-match: A full hand with one stone’s effect shown at the bottom.</em></p>
<h3>You don’t need to know Go</h3>
<p>Go has simple rules, but it’s very deep, so it can be hard to get into. I don’t think the AI in this game is the best (yet), so it shouldn’t be too hard on new players. The tutorial takes you through a real game on one board and covers the important rules: liberties, groups, atari and capture.</p>
<p><img src="/blog/liberty-run-devlog-000-hello-world/03.webp" alt="The tutorial on liberties" width="1920" height="1080" loading="lazy" />
<em>Liberties: the empty points next to a stone.</em></p>
<p><img src="/blog/liberty-run-devlog-000-hello-world/04.webp" alt="The tutorial on atari" width="1920" height="1080" loading="lazy" />
<em>One liberty left is atari.</em></p>
<p><img src="/blog/liberty-run-devlog-000-hello-world/05.webp" alt="The tutorial introducing special stones" width="1920" height="1080" loading="lazy" />
<em>And your first special stone.</em></p>
<h3>A hand you can draw</h3>
<p>Your stones sit in a hand next to the board. You can open the hand editor and draw your own: change the skin color, paint on it, whatever you want. It shows up in your matches and on the menu (even in multiplayer). All of the cross hatching in the game is done with shaders. The only real image asset I’m using is the hand.</p>
<p><img src="/blog/liberty-run-devlog-000-hello-world/06.webp" alt="The hand editor" width="1920" height="1080" loading="lazy" />
<em>A few rings, a star and a heart. A couple of minutes of scribbling.</em></p>
<h3>Where it’s at</h3>
<p>The demo on the itch page has a full run of act 1, Quick Play, a limited Custom Game, the tutorial and the hand editor. The full game already has 89 special stones, 64 relics, 25 opponents, six acts, and multiplayer co-op/versus modes.</p>
<h3>What’s next</h3>
<p>I plan on launching on <strong>Steam</strong> at some point. I don’t have a Steam page yet (currently it’s just me waiting on approval), but as soon as that process is done, I’ll post a wishlist link here. Until then, the demo is on itch, and I’d love feedback on it.</p>
<p>I’m working on rewriting a lot of the descriptions, events and other text in the game. Admittedly, I used AI to generate a lot of it so I could get a feel for things quickly without worrying about the writing. I wanted to see what things would look like with actual text without resorting to Lorem Ipsum. I’ve been programming for a while (since before LLMs were writing code like this), but I still used AI to help with development and writing code. I also plan on using AI to help with localization before launch. I wanted to be open about this, and I’m sorry if that turns you away from the project.</p>
<p>“Liberty Run” was a tentative title. I might change it before the Steam launch, but that’s getting less and less likely.</p>
<p>In the next devlog, I’ll either dig into <strong>the shaders</strong> behind the look or into <strong>the mechanics</strong>, like the stones and their abilities. If you have a preference, leave a comment. It’ll probably decide which one I do.</p>
<p>Thanks for reading, feel free to try the demo!</p>
