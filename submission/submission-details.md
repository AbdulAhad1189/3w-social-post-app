# Submission details

**Project:** Mini Social Post Application (Gather)  
**Candidate:** Abdul Ahad

| Form field | Value |
|---|---|
| Frontend link | https://3w-social-post-app-two.vercel.app/login |
| Public GitHub repository | https://github.com/AbdulAhad1189/3w-social-post-app |
| MongoDB link | https://cloud.mongodb.com/v2/6b27b191f35d92560be8b9cb (Atlas project console; evaluator access must be granted separately if required) |
| Backend link | https://threew-social-post-app-2frp.onrender.com |

## Deployment status

- Render API health check: https://threew-social-post-app-2frp.onrender.com/api/health — verified response: `{"status":"ok"}`.
- Render connected to MongoDB Atlas database `social_post_app`.
- Vercel Production deployment is Ready with `VITE_API_URL` set to the Render API origin.
- Render CORS allows the stable Vercel Production URL and the current Vercel deployment alias.
- Cloudinary is not configured. Image upload requires Cloudinary credentials; text posts, authentication, likes, and comments are available without them.

## MongoDB submission guidance

The application uses the `social_post_app` database and exactly two application collections: `users` and `posts`. The Atlas console URL is not public database access. Grant the evaluator read access using Atlas project access controls if database inspection is part of the submission. Never submit the connection string, database username, password, or other secrets.