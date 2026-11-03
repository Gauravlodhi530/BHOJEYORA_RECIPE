# BHOJEYORA

BHOJEYORA is a vegetarian recipe website featuring Indian favorites, global dishes, and eggless baking inspiration. Browse recipe collections, search and filter recipes, and view ingredient lists and cooking instructions.

## Features

- Homepage sections for recipe ideas, categories, eggless baking, and world vegetarian recipes
- Recipe search and category filters
- Recipe cards with preparation time, servings, ratings, and recipe details
- Category browsing and recipe detail routes
- Informational pages for About, Press & Media, Privacy Policy, Terms & Conditions, Accessibility, and Cookies & Consent
- Responsive layout built with React and Tailwind CSS

## Tech Stack

- React 18
- React Router 6
- Vite 5
- Tailwind CSS 3

## Requirements

- Node.js 18 or later
- npm

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite prints a local URL in the terminal, typically `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

Build and preview the production version:

```bash
npm run build
npm run preview
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/recipes` | Recipe search and collection |
| `/categories` | Recipe categories |
| `/about` | About BHOJEYORA |
| `/recipe/:id` | Recipe details |
| `/press-media` | Press & Media |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions` | Terms & Conditions |
| `/accessibility` | Accessibility Statement |
| `/cookies-and-consent` | Cookies & Consent |

## Project Structure

```text
public/
  Bhojeyora Vegetarian Logo.png
src/
  components/   Shared UI and homepage sections
  data/         Sample recipe and homepage collection data
  pages/        Route-level pages
  App.jsx       Application routes and shared page shell
  main.jsx      React entry point
```

## Recipe Data

The application currently uses local content data:

- `src/data/recipes.js` contains recipe details, ingredients, instructions, and recipe image URLs.
- `src/data/homeSections.js` contains homepage collection and category names, image URLs, and alternative text.

Recipe and collection photographs are served from Unsplash and require an internet connection to load. Confirm the current Unsplash license and any applicable attribution or usage conditions before publishing each image.

## Notes

The legal and privacy pages are general starter content. Review and adapt them to match the site's actual hosting, data practices, and applicable requirements before publishing.
