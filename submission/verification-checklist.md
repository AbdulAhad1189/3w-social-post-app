# Verification checklist

## Implemented in source

- [x] React frontend and Node/Express backend
- [x] MongoDB/Mongoose models with exactly `users` and `posts` collections
- [x] Signup, login, JWT auth, and bcrypt password hashing
- [x] Text, image, and combined post flow with empty-post rejection
- [x] Public feed, author names, timestamps, likes and comments counts
- [x] Like/unlike with `$addToSet` duplicate prevention; liker names embedded in post
- [x] Embedded comments with commenter name and timestamp
- [x] Optimistic like and comment updates
- [x] Responsive Material UI; no TailwindCSS
- [x] Frontend/backend separation, README, `.gitignore`, and `.env.example`
- [x] Render/Vercel configuration and submission document

## Deployment and remaining work

- [x] Install frontend/backend dependencies and run frontend production build
- [x] Run backend API route checks with mocked data
- [x] Provision Atlas and configure the restricted application user
- [x] Connect the deployed backend to Atlas; Render logs confirmed the connection
- [x] Verify production API health endpoint returns `{"status":"ok"}`
- [x] Publish the public GitHub repository
- [x] Deploy backend to Render
- [x] Configure Vercel production API URL and trigger a fresh deployment
- [x] Add production URLs to submission documents
- [ ] Configure Cloudinary and verify image upload
- [ ] Run a full production user-flow check (signup/login/feed/post/like/unlike/comment)
- [ ] Confirm only `users` and `posts` application collections in Atlas
- [ ] Grant evaluator read access to Atlas if required
- [ ] Upload `submission-document.pdf` to the assignment form