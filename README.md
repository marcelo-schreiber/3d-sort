<div align="center">

# 3D Sort

**Watch six classic sorting algorithms run step by step, in an interactive 3D scene.**

[![Tests](https://github.com/marcelo-schreiber/3d-sort/actions/workflows/test.yml/badge.svg?branch=master)](https://github.com/marcelo-schreiber/3d-sort/actions/workflows/test.yml)
[![Netlify Status](https://api.netlify.com/api/v1/badges/0df0640d-32b2-47e8-b9be-015a8818b9d6/deploy-status)](https://app.netlify.com/projects/3dsort/deploys)
[![License](https://img.shields.io/github/license/marcelo-schreiber/3d-sort)](LICENSE)

### [Live demo → 3dsort.marcelo-schreiber.com](https://3dsort.marcelo-schreiber.com/)

<img src=".github/assets/demo.gif" alt="Bubble sort and heap sort animating coloured 3D bars while the camera orbits the scene" width="720" />

</div>

## Overview

3D Sort is an installable web app for learning how sorting algorithms behave. Each sort is broken into steps that you can play, pause, speed up or advance by hand while orbiting the camera around the array.

- **Playback control:** autoplay from 0.5x to 20x, or move one step at a time
- **Editable input:** shuffle the array, or add and remove elements
- **Works offline:** a Progressive Web App that can be installed on desktop and mobile
- **Bilingual:** English and Brazilian Portuguese, chosen from the browser language

## Tech stack

| Area           | Tools                                                |
| -------------- | ---------------------------------------------------- |
| UI             | React 19, TypeScript, Tailwind CSS 4, i18next        |
| 3D & animation | Three.js, React Three Fiber, drei, React Spring      |
| Build & PWA    | Vite 7, vite-plugin-pwa (Workbox)                    |
| Quality        | Vitest, GitHub Actions, Lighthouse CI                |
| Hosting        | Netlify, with a deploy preview for each pull request |

## How it works

Every algorithm is a **JavaScript generator** that yields its current state at each step:

```ts
yield { arr, idx: j, idx2: j + 1, pivot: j + 1, swapped: true };
```

```mermaid
flowchart LR
    A[Sorting generator] -- yields a step --> B[React state]
    B -- array and active indices --> C[React Three Fiber scene]
    C --> D[Spring-animated bars]
    E["Play, pause, speed, next step"] -- calls next --> A
```

This keeps the algorithms separate from the rendering:

- **Playback is simple.** Pausing means not calling `next()`, and changing speed only changes the delay between calls.
- **Algorithms are testable without a browser or WebGL.** Tests run each generator to the end and check the result.
- **Adding an algorithm is a small change.** Write a generator and register it in `ALG_MAP`.

## Algorithms

| Algorithm                                       | Best       | Average    | Worst      | Extra space |
| ----------------------------------------------- | ---------- | ---------- | ---------- | ----------- |
| [Bubble sort](src/utils/sort/bubblesort.ts)       | O(n²)      | O(n²)      | O(n²)      | O(1)        |
| [Selection sort](src/utils/sort/selectionsort.ts) | O(n²)      | O(n²)      | O(n²)      | O(1)        |
| [Insertion sort](src/utils/sort/insertionsort.ts) | O(n)       | O(n²)      | O(n²)      | O(1)        |
| [Merge sort](src/utils/sort/mergesort.ts)         | O(n log n) | O(n log n) | O(n log n) | O(n)        |
| [Quick sort](src/utils/sort/quicksort.ts)         | O(n log n) | O(n log n) | O(n²)      | O(n)        |
| [Heap sort](src/utils/sort/heapsort.ts)           | O(n log n) | O(n log n) | O(n log n) | O(log n)    |

Complexities describe the implementations in this repository, not counting array copies made for the animation. Bubble sort has no early exit, quick sort always pivots on the first element and sorts a copy of the array, and heap sort sifts down recursively.

## Getting started

You need [Node.js](https://nodejs.org/). The project pins version 26 in `.tool-versions`.

```bash
git clone https://github.com/marcelo-schreiber/3d-sort.git
cd 3d-sort
npm install
npm run dev
```

| Command                 | Description                             |
| ----------------------- | --------------------------------------- |
| `npm run dev`           | Start the development server            |
| `npm run build`         | Type-check and build for production     |
| `npm run preview`       | Serve the production build locally      |
| `npm run test:run`      | Run the test suite once                 |
| `npm run test:coverage` | Run the tests and report code coverage  |

## Testing and CI

The Vitest suite has 100% line and branch coverage of the six algorithms and the array utilities. Cases include empty, single-element, already sorted, reversed, duplicate and negative inputs. The React components are not covered yet.

On every push to `master` and every pull request, GitHub Actions type-checks, builds and tests the app on Node.js 24 and 26. Pull requests also get a Lighthouse audit, which fails if the accessibility score drops below 90.

## Contributing

Bug reports and ideas are welcome in the [issues](https://github.com/marcelo-schreiber/3d-sort/issues). To contribute code, fork the repository, create a branch and open a pull request.

## Author

**Marcelo Schreiber** · [GitHub](https://github.com/marcelo-schreiber) · [Email](mailto:marcelorissette15@gmail.com)

Released under the [MIT License](LICENSE).
