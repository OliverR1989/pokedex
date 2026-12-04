# Pokédex

A responsive Pokédex web app that loads Pokémon from the [PokéAPI](https://pokeapi.co/) and shows them as cards with type colors, detail views, stats and cries.

**Live demo:** https://oliverr1989.github.io/pokedex/

## About the project

I built this project as part of my Fullstack Developer training at the [Developer Akademie](https://developerakademie.com/). The goal was to work with a real REST API: load data asynchronously, cache it in the browser, render it with templates and present it on a responsive, accessible interface without any frameworks.

## Features

- **Load Pokémon in batches:** 40 Pokémon per click on "catch more Pokémon", until all Pokémon from the API are loaded
- **Loading screen:** spinner overlay while data is loading; the button is disabled so nothing is loaded twice
- **Pokémon cards:** number, name, official artwork and types, with the card color based on the main type
- **Search:** search the loaded Pokémon by name (from 3 characters), with a message when nothing is found
- **Detail view:** a dialog with image, abilities, height, weight and base stats as bars
- **Browse:** previous and next buttons in the detail view, looping from the last Pokémon back to the first
- **Cry:** play the Pokémon's cry with a button in the detail view
- **Close options:** close button, Escape key or a click outside the dialog
- **Error handling:** a message when the list cannot be loaded; a single Pokémon that fails is skipped instead of breaking the whole page
- **Responsive design:** from 320px up to a max content width of 1440px
- **Accessibility:** semantic list and button elements, aria labels and full keyboard navigation

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, media queries, custom animations)
- JavaScript (ES6+, `fetch`, `async`/`await`, `try`/`catch`, template literals)
- [PokéAPI](https://pokeapi.co/) as the REST data source
- Git and GitHub Pages for version control and hosting

## Project structure

```
pokedex/
├── index.html          # page layout, header with search, dialog
├── script.js           # data loading, rendering, search and dialog logic
├── scripts/
│   └── templates.js    # HTML templates for cards, detail view and messages
├── style.css           # base layout and header/footer styles
├── styles/             # styles for cards, dialog, types, loader and responsive
└── assets/             # fonts and icons
```

## Getting started

No build step or installation is needed.

1. Clone the repository:
   ```
   git clone https://github.com/oliverr1989/pokedex.git
   ```
2. Open `index.html` in your browser, or use an extension like Live Server in VS Code.

An internet connection is required, because all data is loaded from the PokéAPI.

## What I learned

- Working with a REST API and handling asynchronous code with `async`/`await`
- Paginating data with `limit` and `offset` and using the API's `next` field to know when everything is loaded
- Handling errors with `try`/`catch` so one failed request does not break the app
- Separating logic and HTML templates and keeping functions short and readable
- Building an accessible modal with the native `<dialog>` element

## Challenges

- **Creating my own design:** There was no design template for this project, so I had to come up with the whole look myself. I spent a lot of time thinking about what the Pokédex should look like before I started building it. In the end I went with a retro Pokédex style in red, inspired by the device from the games.
- **Finding the right data in the API:** The PokéAPI is very large and deeply nested. It took time to find the fields I actually needed, such as the images, types, stats and cries, and to understand how they are structured.
- **Using the data correctly in my functions:** Once I had found the data, the next step was to access it correctly in my functions and templates, for example with the right paths, loops and indexes. This is where I learned the most about working with objects and arrays.

## Credits

Pokémon data and images are provided by [PokéAPI](https://pokeapi.co/). Pokémon and Pokémon names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc.
