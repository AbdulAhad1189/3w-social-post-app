# Mini Social Post Application

A responsive social feed for text and image posts, with email and password accounts, likes and comments. Built for the 3W Business Private Limited Full Stack Internship Assignment.

## Features

- Sign up and log in with bcrypt password hashing and JWT authentication.
- Public, newest-first feed with pagination.
- Create text-only, image-only, or combined posts.
- Cloudinary image upload with file type and size checks.
- Like and unlike posts; duplicate likes are prevented and liker usernames are stored.
- Add comments with commenter username and timestamp.
- Optimistic like and comment updates.
- Responsive Material UI interface, validation, loading, and error feedback.
- Exactly two application MongoDB collections: `users` and `posts`. Likes and comments are embedded in posts.

## Tech stack

React, Vite, Material UI, React Router, Axios, Node.js, Express, MongoDB Atlas, Mongoose, bcryptjs, JWT, Cloudinary.

## Project structure

```text
frontend/   React + Vite application
backend/    Express REST API and MongoDB models
submission/ Submission details and form document
```

## Local setup

Use Node.js 20 or later. Install dependencies in each app folder:

```sh
cd backend && npm install
cd ../frontend && npm install
```

Copy `backend/.env.example` to `backend/.env` and set the values. Copy `frontend/.env.example` to `frontend/.env` if the API is not at the default `http://localhost:5000`. Start the backend with `npm run dev` in `backend/`, then start the Vite app with `npm run dev` in `frontend/`.

Run the backend route and authentication checks with `npm test` from `backend/`. These use a mocked repository and do not need Atlas credentials. The application itself still needs MongoDB to run.

## Environment variables

Backend: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and optional `PORT`. Frontend: `VITE_API_URL` (API origin, no `/api` suffix). Never commit `.env` files.

Image uploads require Cloudinary credentials. Auth and text posts work without Cloudinary configured; image upload returns a clear configuration error.

## API overview

| Method | Path | Auth | Purpose |
|---|---|---:|---|
| GET | `/api/health` | No | Service health |
| POST | `/api/auth/signup` | No | Create account |
| POST | `/api/auth/login` | No | Authenticate |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/posts?page=1&limit=10` | No | Paginated public feed |
| POST | `/api/posts` | Yes | Create post (`text`, optional `image` file) |
| POST | `/api/posts/:id/like` | Yes | Like post (idempotent) |
| DELETE | `/api/posts/:id/like` | Yes | Unlike post |
| GET | `/api/posts/:id/comments` | No | List embedded comments |
| POST | `/api/posts/:id/comments` | Yes | Add comment |

## Database structure

The application uses exactly two collections: `users` (name, normalized email, password hash, timestamps) and `posts` (author ID and username, text, image URL, embedded likes, embedded comments, timestamps). Mongoose disables automatic creation of a separate collection for any other model. MongoDB Atlas may maintain its own internal system collections; the two-collection limit applies to application data.

## Screenshots

Add deployed desktop and mobile screenshots here after deployment.

## Deployment

- Frontend: https://3w-social-post-app-two.vercel.app
- Backend: https://threew-social-post-app-2frp.onrender.com
- API health: https://threew-social-post-app-2frp.onrender.com/api/health
- MongoDB Atlas project: https://cloud.mongodb.com/v2/6b27b191f35d92560be8b9cb

The deployed backend connects to the Atlas database `social_post_app`. Render CORS allows the stable Vercel frontend origin and the current deployment alias. The Atlas console link requires project membership; it does not expose database credentials. Cloudinary is not configured in the current deployment, so image uploads need Cloudinary credentials. Text posts, authentication, likes, and comments are available without them. Render's free instance may take 50 seconds or more to wake after inactivity.

## Author

Abdul Ahad