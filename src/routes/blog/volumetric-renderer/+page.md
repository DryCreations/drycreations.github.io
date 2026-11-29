---
title: "Volumetric Renderer"
date: "2020-12-02"
author: "Hayden Mankin"
categories: ["C/C++", "School", "Project", "Computer Science"]
excerpt: "Using OpenGL to render a volumetric model"
image: "/blog/volumetric-renderer/b2e33aba75.webp"
thumb: "/blog/volumetric-renderer/thumb.webp"
imageWidth: 797
imageHeight: 791
imageAlt: "Heart"
---

## Volumetric Renderer

The goal of this project was to read in a volumetric model from a .raw file and render it on the screen. There were many challenges in this project, and many of in the class got a little excited and went further than the projects specifications.

The project specification did not require us to use opacity or anything to represent the value of each point in the volumetric model. However I really wanted to get it working as the red highlights in some sample volumetric renderers look very nice. 

The first issue I ran into in using opacity to let the inner dots be visible is how things are drawn in OpenGL, when using opacity everything must be drawn from back to front. Since you can freely rotate the object, this causes an issue of how to order every pixel in the draw method.

Sorting every pixel by by distance to the viewing plane would be simple with projections, however it leaves a lot to be desired in performance and can no longer take advantage of call lists. The solution I came up with was to create 8 call lists, with the points loaded in and sorted based on distance to the viewing plane while looking at each of the 8 corners of the bounding box. This allowed me to instead figure out what corner was closest to the viewing plane (8 calculations, instead of 1 for every dot), and then call the corresponding display list. This allowed me to freely rotate using transparency without strange artifacts from certain angles.


Github Repository: [https://github.com/DryCreations/CEG4500-Project1](https://github.com/DryCreations/CEG4500-Project1)


<video src="/blog/volumetric-renderer/6787ac857c.mp4" aria-label="Heart" autoplay loop muted playsinline controls></video>
