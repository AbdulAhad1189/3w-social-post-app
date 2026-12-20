# Verification checklist

## Assignment features

- [x] React frontend and Node/Express backend; Material UI used, no TailwindCSS
- [x] Signup/login with bcrypt password hashing and JWT authentication
- [x] Text-only, image-only, and combined post support; empty posts rejected
- [x] Public paginated feed with author, timestamp, likes and comments counts
- [x] Like/unlike with duplicate prevention and liker usernames stored in each post
- [x] Embedded comments with commenter username and timestamp
- [x] Optimistic UI updates for likes and comments
- [x] Responsive CSS breakpoints included for desktop and mobile
- [x] Separate frontend/backend folders, README, `.gitignore`, `.env.example`

## Verification performed

- [x] Backend automated tests: 7 passed, 0 failed. These cover health/CORS, signup/hash, login/auth, post validation/feed, Cloudinary configuration response, likes/unlikes/comments, and the two-model constraint.
- [x] Frontend production build completed successfully.
- [x] Render deployment is live; logs show MongoDB connected and API listening on its assigned port.
- [x] Production API health endpoint returns `{"status":"ok"}`.
- [x] Public posts endpoint returns a valid empty feed response.
- [x] Atlas Data Explorer confirms `social_post_app` contains exactly `posts` and `users` (0 documents at the time checked).
- [x] Vercel production deployment is Ready and the login page loads.
- [x] CORS allows the stable production domain and current deployment alias.
- [x] Cloudinary credentials are configured in Render using the free option; no paid plan was selected.
- [x] Submission Markdown and PDF are prepared.

## Remaining manual or credential-dependent items

- [ ] Run a real production image upload and verify the delivered image URL.
- [ ] Create a real account and exercise production signup/login/post/like/comment flows. No test account was added to the live database.
- [ ] Grant evaluator access to Atlas if they need to inspect the database; the console URL alone does not grant access.
- [ ] Upload `submission/submission-document.pdf` in the assignment form.
- [ ] Review the live app at a mobile viewport; responsive breakpoints are in place, but a live mobile screenshot was not captured.