<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/assets/logo.png" />
    <img src="src/assets/logo-light.png" alt="BingeWatch" width="300" />
  </picture>
</h1>

<p align="center">
  A React web app to browse TV series from the TVMaze API: search by name, filter by genre, open each show's page, and keep a personal watchlist with your own notes. 
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/React%20Router-CA4245?logo=reactrouter&logoColor=white" alt="React Router" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="License" />
</p>

> First practical assignment for the Advanced Web Programming for Front-end course unit of the Software Development CTeSP at ISTEC Porto (academic year 2026/2027). Developed as a group project.
> Theme 3: TV series guide, using the [TVMaze API](https://www.tvmaze.com/api).  
> Completed in December 2026.  
> Unofficial, non-commercial project, not affiliated with TVMaze (see [Disclaimer](#disclaimer)).

**Live site:** https://sofiaateixeiraa.github.io/bingewatch/

## Screenshots

<table align="center">
  <tr>
    <td align="center"><img src="docs/screenshots/listing.png" width="260" alt="Show listing" /></td>
    <td align="center"><img src="docs/screenshots/detail.png" width="260" alt="Show detail page" /></td>
    <td align="center"><img src="docs/screenshots/watchlist.png" width="260" alt="Watchlist page" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Listing</sub></td>
    <td align="center"><sub>Show detail</sub></td>
    <td align="center"><sub>Watchlist</sub></td>
  </tr>
</table>

<table align="center">
  <tr>
    <td align="center"><img src="docs/screenshots/genre-filter.png" width="260" alt="Listing filtered by the Comedy genre" /></td>
    <td align="center"><img src="docs/screenshots/search-and-genre.png" width="260" alt="Search combined with the Science-Fiction genre filter" /></td>
    <td align="center"><img src="docs/screenshots/no-results.png" width="260" alt="Message shown when no show matches the search" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Genre filter</sub></td>
    <td align="center"><sub>Search and genre together</sub></td>
    <td align="center"><sub>No results</sub></td>
  </tr>
</table>

<table align="center">
  <tr>
    <td align="center"><img src="docs/screenshots/pagination.png" width="260" alt="Page buttons at the bottom of the show listing" /></td>
    <td align="center"><img src="docs/screenshots/note-added.png" width="260" alt="Personal note form after adding a note" /></td>
    <td align="center"><img src="docs/screenshots/mobile.png" width="140" alt="Show listing on a phone screen" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Pagination</sub></td>
    <td align="center"><sub>Personal notes</sub></td>
    <td align="center"><sub>Mobile</sub></td>
  </tr>
</table>

## Features

- **Show listing** (`/`): loads the first 20 pages of the TVMaze show index with `useEffect` and `fetch` (requested in parallel), and handles the three request states (loading skeleton, readable error message with a retry button, and the data). Each card shows the poster, year, network, genres, rating and whether the show is still running.
- **Search and genre filter**: a controlled search input filters by name, and a row of genre buttons filters by genre. Both work together, the number of visible shows is displayed, a "clear filters" button resets them, and there is a dedicated message when nothing matches.
- **Pagination**: the listing shows 25 shows per page, with numbered page buttons (shortened with an ellipsis when there are many pages) and a "Próximo" (next) button. Changing the search or the genre goes back to page 1.
- **Show detail page** (`/shows/:id`): fetches a single show by its id, with its own loading and error states (invalid id, show not found, server or network errors). Shows the poster, status, rating, premiere and end dates, runtime, network, language, genres, synopsis and a link to the official site.
- **Personal watchlist** (`/watchlist`): add or remove shows from the listing, the detail page or the watchlist itself. Saved shows are laid out in a grid, with two columns on large screens, and the navigation bar shows how many shows are on the list.
- **Personal notes**: a controlled form with four fields (show name, score from 1 to 10, status and comment) and validation for each required field. After submitting, the form is cleared and a confirmation message appears. Notes can be removed.
- **Interface**: dark theme used across every page, responsive layout from phone to desktop, alt text on every image, a label for every form field, and visible keyboard focus.

The watchlist and the notes are kept in memory with `useState` (updated immutably, without `push`), so they are lost when the page is reloaded, as the assignment allows.

## Tech stack

| Area         | Technology                                                                                    |
| ------------ | --------------------------------------------------------------------------------------------- |
| Framework    | [React](https://react.dev/) 19 with TypeScript                                                |
| Build tool   | [Vite](https://vite.dev/)                                                                     |
| Styling      | [Tailwind CSS](https://tailwindcss.com/) 4 and the [Archivo](https://fonts.google.com/specimen/Archivo) font |
| Routing      | [React Router](https://reactrouter.com/)                                                      |
| External API | [TVMaze](https://www.tvmaze.com/api) (public, no API key needed)                              |
| Code quality | [Oxlint](https://oxc.rs/)                                                                     |
| Hosting      | [GitHub Pages](https://pages.github.com/), deployed with GitHub Actions                       |

### API endpoints used

| Endpoint                                  | Used for                       |
| ----------------------------------------- | ------------------------------ |
| `https://api.tvmaze.com/shows?page={0…19}` | Show listing (first 20 pages)  |
| `https://api.tvmaze.com/shows/{id}`       | Show detail page               |

Search, genre filtering and pagination run on the client, over the shows already loaded.

## Project structure

```
bingewatch/
├── .github/
│   └── workflows/        # GitHub Pages deploy workflow
├── docs/
│   └── screenshots/      # README screenshots
├── public/               # favicon and static icons
├── src/
│   ├── components/       # reusable components (ShowCard, ShowGrid, SearchBar, GenreFilter,
│   │                     #   Loading, ErrorMessage, NavBar, NoteForm, WatchListItem)
│   ├── pages/            # ShowsPage (listing), DetailPage, Wishlist
│   ├── types/            # TypeScript types: show (API data), note, props
│   ├── index.css         # Tailwind and font import
│   └── main.tsx          # entry point: routes, watchlist and notes state
├── index.html
├── package.json
└── vite.config.ts
```

## Getting started

### Live site

The site is published with GitHub Pages: https://sofiaateixeiraa.github.io/bingewatch/

Every push to `main` builds the app and publishes it again through the [Deploy to GitHub Pages](.github/workflows/deploy.yml) workflow.

### Run locally

#### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version) and npm

#### Setup

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/sofiaateixeiraa/bingewatch.git
   cd bingewatch
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

   Then open the address Vite prints in the terminal (by default http://localhost:5173/bingewatch/).

#### Other commands

```bash
npm run build     # type-check and build for production (output in dist/)
npm run preview   # serve the production build locally
npm run lint      # run Oxlint
```

## Team

- [Sofia Teixeira](https://github.com/sofiaateixeiraa): project setup (Vite, TypeScript, Tailwind CSS), shared types and props, show listing page with the loading, error and data states, search and genre filter, the `ShowCard`, `ShowGrid`, `SearchBar`, `GenreFilter`, `Loading` and `ErrorMessage` components, the logo in the navigation bar, the GitHub Pages deployment and this README
- [Gonçalo Pereira](https://github.com/Yatate): routing and the watchlist and notes state, show detail page, watchlist page and its grid layout, pagination of the show listing, `NoteForm` with validation, and the `NavBar` and `WatchListItem` components

## Use of AI tools

As the assignment requires, this section states where AI coding assistants were used:

- **Visual design:** [Claude](https://claude.ai/) was used to help define the look of the site: the dark colour palette, the typography (Archivo font), the layout of the pages and cards, and the Tailwind CSS classes used to style the components.

## Acknowledgements

- TV show data from [TVMaze](https://www.tvmaze.com/), provided through its public API under the [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/) license.
- [React](https://react.dev/), [Vite](https://vite.dev/), [Tailwind CSS](https://tailwindcss.com/), [React Router](https://reactrouter.com/) and the open-source packages listed in `package.json`.

## License

The source code of this project is released under the [MIT License](LICENSE).

Show data from TVMaze remains under its own license ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Posters, show names and trademarks belong to their respective owners and are not covered by the MIT License.

## Disclaimer

BingeWatch is an unofficial, non-commercial project made for educational purposes only. It is not affiliated with, sponsored by, or endorsed by TVMaze or by any TV network or studio. All show titles and posters shown in the app are trademarks and/or copyrighted works of their respective owners.
