import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

process.env.JWT_SECRET = 'integration-test-secret-that-is-at-least-32-characters';
process.env.CLIENT_URL = 'http://localhost:5173';
delete process.env.CLOUDINARY_CLOUD_NAME;
delete process.env.CLOUDINARY_API_KEY;
delete process.env.CLOUDINARY_API_SECRET;

const [{ default: app }, { default: User }, { default: Post }, { default: request }] = await Promise.all([
  import('../app.js'), import('../models/User.js'), import('../models/Post.js'), import('supertest'),
]);

const authorId = '65f000000000000000000001';
const otherId = '65f000000000000000000002';
const author = { _id: authorId, id: authorId, name: 'Ahad Noor', email: 'ahad@example.com' };
const otherUser = { _id: otherId, id: otherId, name: 'Sam Lee', email: 'sam@example.com' };
const records = { users: [], posts: [] };
const bearer = (token) => `Bearer ${token}`;

function installRepositoryFakes() {
  User.exists = async ({ email }) => records.users.some((user) => user.email === email);
  User.create = async (data) => {
    const user = { ...data, _id: new mongoose.Types.ObjectId(), id: null };
    user.id = user._id.toString();
    records.users.push(user);
    return user;
  };
  User.findOne = ({ email }) => ({ select: async () => records.users.find((user) => user.email === email) || null });
  User.findById = (id) => ({ select: async () => records.users.find((user) => user.id === String(id) || user._id.toString() === String(id)) || null });

  Post.create = async (data) => {
    const post = { ...data, _id: new mongoose.Types.ObjectId(), likes: [], comments: [], createdAt: new Date(), updatedAt: new Date() };
    records.posts.unshift(post);
    return post;
  };
  Post.find = () => {
    let skip = 0;
    let limit = records.posts.length;
    const query = {
      sort() { return this; },
      skip(value) { skip = value; return this; },
      limit(value) { limit = value; return this; },
      lean: async () => records.posts.slice(skip, skip + limit),
    };
    return query;
  };
  Post.countDocuments = async () => records.posts.length;
  Post.findById = (id) => ({ select() { return this; }, lean: async () => {
    const post = records.posts.find((item) => item._id.toString() === String(id));
    return post ? { comments: post.comments } : null;
  } });
  Post.findByIdAndUpdate = async (id, update) => {
    const post = records.posts.find((item) => item._id.toString() === String(id));
    if (!post) return null;
    if (update.$addToSet?.likes) {
      const like = update.$addToSet.likes;
      if (!post.likes.some((item) => String(item.userId) === String(like.userId))) post.likes.push(like);
    }
    if (update.$pull?.likes) post.likes = post.likes.filter((item) => String(item.userId) !== String(update.$pull.likes.userId));
    if (update.$push?.comments) post.comments.push({ ...update.$push.comments, _id: new mongoose.Types.ObjectId(), createdAt: new Date() });
    return post;
  };
}

installRepositoryFakes();
afterEach(() => { records.users.length = 0; records.posts.length = 0; });

async function createUser(data) {
  const response = await request(app).post('/api/auth/signup').send(data);
  assert.equal(response.status, 201);
  return response.body;
}
async function createPost(user, text) {
  const account = await createUser({ ...user, password: 'secure-pass-2026' });
  const response = await request(app).post('/api/posts').set('Authorization', bearer(account.token)).send({ text });
  assert.equal(response.status, 201);
  return { account, post: response.body.post };
}

describe('social post API', () => {
  it('reports service health and keeps CORS restricted', async () => {
    assert.deepEqual((await request(app).get('/api/health')).body, { status: 'ok' });
    assert.equal((await request(app).get('/api/health').set('Origin', 'https://unapproved.example')).status, 403);
  });

  it('validates signup, stores a bcrypt hash, and does not return it', async () => {
    assert.equal((await request(app).post('/api/auth/signup').send({ name: 'A', email: 'bad', password: 'x' })).status, 400);
    const signup = await createUser({ name: author.name, email: author.email, password: 'secure-pass-2026' });
    assert.equal(User.schema.path('password').options.select, false);
    assert.equal(await bcrypt.compare('secure-pass-2026', records.users[0].password), true);
    assert.equal(JSON.stringify(signup).includes(records.users[0].password), false);
    assert.equal((await request(app).post('/api/auth/signup').send({ name: author.name, email: author.email, password: 'another-pass-2026' })).status, 409);
  });

  it('authenticates credentials and blocks protected routes without a token', async () => {
    const signup = await createUser({ name: author.name, email: author.email, password: 'secure-pass-2026' });
    const login = await request(app).post('/api/auth/login').send({ email: author.email, password: 'secure-pass-2026' });
    assert.equal(login.status, 200);
    assert.equal(login.body.user.email, author.email);
    assert.equal(JSON.stringify(login.body).includes(records.users[0].password), false);
    assert.equal((await request(app).post('/api/auth/login').send({ email: author.email, password: 'wrong-pass-2026' })).status, 401);
    assert.equal((await request(app).get('/api/auth/me').set('Authorization', bearer(signup.token))).body.user.email, author.email);
    assert.equal((await request(app).post('/api/posts').send({ text: 'blocked without auth' })).status, 401);
  });

  it('rejects empty posts and returns the paginated public feed', async () => {
    const account = await createUser({ name: author.name, email: author.email, password: 'secure-pass-2026' });
    assert.equal((await request(app).post('/api/posts').set('Authorization', bearer(account.token)).send({ text: '  ' })).status, 400);
    const created = await request(app).post('/api/posts').set('Authorization', bearer(account.token)).send({ text: 'A little moment from today.' });
    assert.equal(created.status, 201);
    assert.equal(created.body.post.username, author.name);
    const feed = await request(app).get('/api/posts?page=1&limit=1');
    assert.equal(feed.status, 200);
    assert.equal(feed.body.total, 1);
    assert.equal(feed.body.posts[0].text, created.body.post.text);
  });

  it('requires Cloudinary for a valid image-only post', async () => {
    const account = await createUser({ name: author.name, email: author.email, password: 'secure-pass-2026' });
    const response = await request(app).post('/api/posts').set('Authorization', bearer(account.token)).attach('image', Buffer.from('not-a-real-image'), { filename: 'sample.png', contentType: 'image/png' });
    assert.equal(response.status, 503);
    assert.match(response.body.message, /Cloudinary/);
  });

  it('prevents duplicate likes, supports unlike, and stores comments with names and timestamps', async () => {
    const { post } = await createPost(author, 'A little moment from today.');
    const account = await createUser({ name: otherUser.name, email: otherUser.email, password: 'secure-pass-2026' });
    const url = `/api/posts/${post._id}/like`;
    assert.equal((await request(app).post(url).set('Authorization', bearer(account.token))).body.count, 1);
    const repeat = await request(app).post(url).set('Authorization', bearer(account.token));
    assert.equal(repeat.body.count, 1);
    assert.equal(repeat.body.likes[0].username, otherUser.name);
    assert.equal((await request(app).delete(url).set('Authorization', bearer(account.token))).body.count, 0);
    const comment = await request(app).post(`/api/posts/${post._id}/comments`).set('Authorization', bearer(account.token)).send({ text: 'What a lovely moment!' });
    assert.equal(comment.status, 201);
    assert.equal(comment.body.comment.username, otherUser.name);
    assert.ok(comment.body.comment.createdAt);
    assert.equal(comment.body.count, 1);
    assert.equal((await request(app).get(`/api/posts/${post._id}/comments`)).body.comments[0].text, 'What a lovely moment!');
    assert.equal((await request(app).post(`/api/posts/${post._id}/comments`).set('Authorization', bearer(account.token)).send({ text: ' ' })).status, 400);
  });

  it('defines exactly the two application MongoDB models', () => {
    assert.deepEqual(mongoose.modelNames().sort(), ['Post', 'User']);
    assert.deepEqual([User.collection.collectionName, Post.collection.collectionName].sort(), ['posts', 'users']);
  });
});
