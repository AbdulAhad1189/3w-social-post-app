import { Router } from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import Post from '../models/Post.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter(req, file, done) {
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.mimetype)) return done(Object.assign(new Error('Choose a JPG, PNG, WebP, or GIF image.'), { status: 400 }));
  done(null, true);
} });
const imageConfigured = () => ['CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'].every((key) => process.env[key]);

router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(20, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
    const [posts, total] = await Promise.all([
      Post.find().sort({ createdAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Post.countDocuments(),
    ]);
    res.json({ posts, page, pages: Math.ceil(total / limit), total });
  } catch (error) { next(error); }
});

router.get('/:id/comments', async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).select('comments').lean();
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    res.json({ comments: post.comments });
  } catch (error) { next(error); }
});

router.post('/', requireAuth, upload.single('image'), async (req, res, next) => {
  try {
    const text = String(req.body.text || '').trim();
    if (text.length > 2000) return res.status(400).json({ message: 'Posts can be up to 2,000 characters.' });
    if (!text && !req.file) return res.status(400).json({ message: 'Add some text or choose an image to create a post.' });
    let imageUrl = '';
    if (req.file) {
      if (!imageConfigured()) return res.status(503).json({ message: 'Image uploads are not configured yet. Add the Cloudinary environment variables to the backend.' });
      cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET, secure: true });
      imageUrl = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: '3w-social-post-app', resource_type: 'image' }, (error, result) => error ? reject(error) : resolve(result.secure_url));
        stream.end(req.file.buffer);
      });
    }
    const post = await Post.create({ userId: req.user._id, username: req.user.name, text, imageUrl });
    res.status(201).json({ post });
  } catch (error) { next(error); }
});

router.post('/:id/like', requireAuth, async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { $addToSet: { likes: { userId: req.user._id, username: req.user.name } } }, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    res.json({ likes: post.likes, count: post.likes.length });
  } catch (error) { next(error); }
});

router.delete('/:id/like', requireAuth, async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { $pull: { likes: { userId: req.user._id } } }, { new: true });
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    res.json({ likes: post.likes, count: post.likes.length });
  } catch (error) { next(error); }
});

router.post('/:id/comments', requireAuth, async (req, res, next) => {
  try {
    const text = String(req.body.text || '').trim();
    if (!text || text.length > 1000) return res.status(400).json({ message: 'Comments must be between 1 and 1,000 characters.' });
    const comment = { userId: req.user._id, username: req.user.name, text };
    const post = await Post.findByIdAndUpdate(req.params.id, { $push: { comments: comment } }, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    res.status(201).json({ comment: post.comments.at(-1), count: post.comments.length });
  } catch (error) { next(error); }
});

export default router;
