# Mini Social Post Application — Task Submission

**Candidate name:** Abdul Ahad  
**Project name:** Gather — Mini Social Post Application

## Links

- **Frontend:** https://3w-social-post-app-two.vercel.app/login
- **Public GitHub repository:** https://github.com/AbdulAhad1189/3w-social-post-app
- **Backend API:** https://threew-social-post-app-2frp.onrender.com
- **API health check:** https://threew-social-post-app-2frp.onrender.com/api/health
- **MongoDB Atlas project:** https://cloud.mongodb.com/v2/6b27b191f35d92560be8b9cb

The Atlas link opens the project console for an authorized Atlas member. Evaluators need to be granted Atlas access separately if they must inspect the database. Do not share a MongoDB connection string, username, or password in this document.

## Technology stack

React, Vite, Material UI, React Router, Axios, Node.js, Express, MongoDB Atlas, Mongoose, bcryptjs, JWT, Cloudinary.

## Project description

Gather is a responsive social feed where members can share short text updates and images, see moments from the community, and respond with likes and comments.

## Implemented features

- Email and password signup/login with bcrypt hashing and JWT-protected actions.
- Public paginated feed with author, post content, image, timestamp, like count, and comment count.
- Text-only, image-only, and text-plus-image post support with client and server validation.
- Cloudinary upload integration with a 5 MB limit and image type validation.
- Like/unlike with duplicate prevention and stored liker username.
- Embedded comments with author, text, and timestamp; optimistic UI updates.
- Responsive Material UI layout, loading states, empty states, and error feedback.
- Exactly two application MongoDB collections: `users` and `posts`.

## Deployment notes

The Render API health endpoint was verified and returned `{"status":"ok"}` after connecting to MongoDB Atlas. The Vercel Production deployment is Ready. Render CORS allows the stable frontend domain and the current Vercel deployment alias. Render’s free service can sleep when idle and may take time to wake. Image uploads require Cloudinary credentials, which are not configured in the current deployment; signup, login, text posts, likes, and comments do not depend on Cloudinary.