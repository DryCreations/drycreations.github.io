---
title: "Live Code Snippets"
date: "2021-05-14"
author: "Hayden Mankin"
categories: ["Blog Features"]
excerpt: "A collection of live code editors in different languages."
sketch: "automata"
---

<script>
	import LiveCode from '#lib/widgets/LiveCode.svelte';
</script>

<LiveCode />


I'm using [Klipse](https://github.com/viebel/klipse) to render live code editors in different languages. I only enabled a few different languages on this blog, mostly because I don't know all of the languages it has available. This allows me to write more immersive blog posts with interactive elements.

## Javascript

```eval-js
console.log("Hello World");
```

## C++

```eval-cpp
#include <iostream>
using namespace std;

int main()
{
  cout << "Hello World" << endl;
  return 0;
}
```

## Python

```eval-python
print("Hello World")
```

## Brainfuck

```eval-brainfuck
++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]>>.>---.+++++++..+++.>>.<-.<.+++.------.--------.>>+.>++.
```
