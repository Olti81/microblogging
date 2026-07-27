# Microblogging

A small personal microblogging app built with Next.js. Lets you write short posts and upload photos, backed by a local SQLite database.

## Features

- Post feed (`app/page.js`)
- Individual post pages (`app/posts/[id]`)
- Photo uploads and a photo gallery page (`app/photos`)
- API routes for posts and uploads (`app/api/posts`, `app/api/upload`, `app/api/photos`)
- Storage via `better-sqlite3` (local `.db` file, gitignored)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The SQLite database file is created automatically on first run and is not committed to the repo.
