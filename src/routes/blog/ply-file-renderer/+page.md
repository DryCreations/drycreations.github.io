---
title: "Ply File Renderer"
date: "2020-12-01"
author: "Hayden Mankin"
categories: ["Project", "Computer Science", "C/C++", "School"]
excerpt: "Using OpenGL to render a ply file."
image: "/blog/ply-file-renderer/0363e57d78.png"
thumb: "/blog/ply-file-renderer/thumb.webp"
imageWidth: 1205
imageHeight: 809
imageAlt: "Bunny"
---

## Ply File Renderer

This was completed as part of my Computer Graphics course. We were given starter code to read the ply file into a predefined data structure, our job was to draw the ply file to the screen, and allow user input to rotate the object.

I ended up slightly modifying the starter code to measure a bounding box around all of the vertices for better display, many of the sample ply files we were given were of vastly different sizes, this allowed me to center them and resize them automatically.


Github Repository: [https://github.com/DryCreations/CEG4500-Project1](https://github.com/DryCreations/CEG4500-Project1)


<video src="/blog/ply-file-renderer/69cb16d6b8.mp4" aria-label="Icosahedron rendering" autoplay loop muted playsinline controls></video>
