# Submission details

**Project:** Mini Social Post Application (Gather)

**Candidate:** Abdul Ahad

| Form field | Value |
|---|---|
| Frontend link | BLOCKED — set after Vercel deployment |
| Public GitHub repository | BLOCKED — GitHub CLI is unavailable and no remote is configured |
| MongoDB link | MongoDB Atlas project or database overview URL, shared with the evaluator using Atlas access controls. Do not submit a connection string or a URL containing credentials. No Atlas project URL is available yet. |
| Backend link | BLOCKED — set after Render deployment |

## MongoDB submission guidance

The application targets the `social_post_app` Atlas database and uses only the `users` and `posts` application collections. For the form’s MongoDB Link field, provide the Atlas project or database overview URL only after granting the evaluator suitable read access through Atlas. Never put the MongoDB connection string, username, password, API key, or other secret in this document or the form.

## Current status

The frontend and backend dependencies are installed. The frontend production build and six mocked API checks pass. A real MongoDB integration run is blocked because Windows Application Control will not launch `mongod`; frontend visual review is blocked because the available browser cannot reach local loopback. Atlas setup, GitHub publication, and deployments still need account access and configuration. Replace the placeholder links only after those steps succeed.
