# Verification checklist

Run and record the results when package installation and the required service credentials are available.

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

## Still needs an executable environment or external account

- [x] Install frontend/backend dependencies and run frontend production build
- [x] Run backend API route checks for health, CORS, signup/login, protected access, post validation/feed, image upload configuration response, likes, unlikes, and comments
- [ ] Run backend against a real or disposable MongoDB instance and verify collection count
- [ ] Exercise auth, protected route, post variants, empty rejection, feed pagination, duplicate like, unlike, comments, and error responses
- [ ] Confirm only `users` and `posts` application collections in Atlas
- [ ] Verify responsive desktop/mobile views in browser (local preview could not be reached by the available browser)
- [ ] Configure Cloudinary, then verify image upload and graceful error without credentials
- [ ] Create/configure Atlas database and restricted user
- [ ] Publish the public GitHub repository and inspect staged files for secrets
- [ ] Deploy backend to Render and frontend to Vercel
- [ ] Verify production signup/login/feed/post/image/like/unlike/comment and CORS/API URL
- [ ] Add real verified submission links and upload `submission-document.md` to the form
