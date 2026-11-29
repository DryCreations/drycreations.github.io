---
title: "Anime Search"
date: "2019-12-27"
author: "Hayden Mankin"
categories: ["Project", "HTML/CSS", "Javascript", "Web Development"]
excerpt: "Uses the trace.moe api to build a search engine for finding what anime is in a screenshot."
image: "/blog/anime-search/e8b579440d.webp"
thumb: "/blog/anime-search/thumb.webp"
imageWidth: 1600
imageHeight: 1033
imageAlt: "Anime Search Screenshot"
---

## Anime Search

This project allowed me to practice making UI's using Vue and Vuetify, however the core thing I wanted to learn about was how to use an API. the [trace.moe](https://soruly.github.io/trace.moe/#/) api lets someone send a screenshot of an anime, and it returns it's guesses of what episode it's from as well as a timestamp.

I ended up taking this API and tacking on another step as well, and query [AniList](https://anilist.gitbook.io/anilist-apiv2-docs/) to get more information on the anime and link the user to the AniList page.

Learning how to utilize an API was definitely a challenge, but I got lot's of experience reading documentation and then tweaking the examples to suit my own needs. Since the anilist API uses GraphQL, I spent time working out what information I needed for this project as well.

Github Repository: [https://github.com/DryCreations/AnimeSearch](https://github.com/DryCreations/AnimeSearch/tree/master/src)

Live at: [https://drycreations.github.io/AnimeSearch/](https://drycreations.github.io/AnimeSearch/)
