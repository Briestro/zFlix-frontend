# zFlix

A movie catalog web app with a streaming-style dark theme. Users can browse and search movies, read details, and join the conversation in the comments, while admins can add new titles to the catalog.

This app connects to the [zFlix API](https://github.com/Briestro/zFlix-backend).

## Tech Stack

- **Vue 3** (Composition API, `<script setup>`)
- **Vite** for development and builds
- **Vue Router** with a route guard for admin pages
- **Axios** for API requests, with an auth token interceptor
- **Notyf** for toast notifications
- Custom CSS (no UI framework)

## Features

### Everyone
- Landing page with a hero section and the latest additions
- Register and sign in, with login that persists across refreshes
- Browse the full catalog and search by title, director, or genre
- Movie detail pages with director, year, genre, and description

### Signed-in users
- Read and post comments on any movie

### Admins
- Add new movies to the catalog from a protected page
- Admin badge in the navigation bar

### General
- Responsive layout with a mobile navigation menu
- Toast feedback for sign-in, registration, and form actions

## Getting Started

### Prerequisites

- Node.js 20.19 or later
- A running instance of the zFlix API

### Installation

```bash
git clone https://github.com/Briestro/zFlix-frontend.git
cd zFlix-frontend
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:4000
```

Set this to the base URL of your zFlix API, with no trailing slash. If it is not set, the app uses `http://localhost:4000`. Vite reads it at build time, so restart the dev server or rebuild after changing it.

### Run

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/   # Navbar, movie card
│   ├── router/       # Routes and admin guard
│   ├── views/        # Home, Movies, MovieDetail, AddMovie, Login, Register
│   ├── api.js        # Axios instance with token interceptor
│   ├── auth.js       # Reactive auth state
│   └── notyf.js      # Toast notification setup
└── vite.config.js
```

## Deployment

Hosted on **Vercel**, with the API on **Render** and the database on **MongoDB Atlas**. Set `VITE_API_URL` in the Vercel project settings to the API URL. The app uses hash-based routing (`/#/movies`), so page refreshes work without extra server configuration.

## Author

**Brian Kelly Roque**
