# Mutahus Global School Van System

This is a static website for **Mutahus Global** school van service with MongoDB backend functions.

## Current Features

- Business homepage
- Parent register page
- Parent login page
- Parent dashboard
- Add child page
- Upload payment proof page
- Admin dashboard
- Admin students
- Admin parents
- Admin payments
- Admin announcements
- Admin rules manager
- FAQ and Terms/Rules page
- Mobile responsive layout
- MongoDB Step 1 test connection
- MongoDB Step 2 parent registration API

## Important

Do not put your MongoDB password inside GitHub files.

The MongoDB connection string must be stored as an environment variable:

```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/mutahus_global?appName=vansystem
```

## Backend Functions

This project currently uses Netlify Functions:

```text
netlify/functions/db.js
netlify/functions/test-db.js
netlify/functions/register-parent.js
```

## MongoDB Collections

The project will use:

```text
mutahus_global
├── connection_tests
├── parents
├── students
├── payments
├── announcements
├── rules
└── admins
```

## How to Upload to GitHub

1. Create a new GitHub repository.
2. Upload all files from this folder.
3. Do not upload `.env`.
4. Commit changes.

## How to Deploy

This project uses Netlify Functions, so normal GitHub Pages will not run the backend functions.

You need a platform that supports serverless functions, such as:

- Netlify
- Vercel, but the backend files must be converted from Netlify Functions to Vercel API routes
- Render, but backend must be changed to Express server

## Test MongoDB

After deployment with environment variable `MONGODB_URI`, open:

```text
https://YOUR-SITE.netlify.app/mongodb-test.html
```

or direct function:

```text
https://YOUR-SITE.netlify.app/.netlify/functions/test-db
```

If successful, MongoDB will create:

```text
Database: mutahus_global
Collection: connection_tests
```

## Current Database Progress

Done:

- MongoDB connection test
- Parent registration API

Not done yet:

- Parent login API
- Add child API
- Parent dashboard API
- Payment API
- Admin APIs
- Announcement and rules APIs
