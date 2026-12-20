import { useState } from 'react';
import { Avatar, Box, Button, CircularProgress, IconButton, TextField } from '@mui/material';
import { Favorite, FavoriteBorder, ModeCommentOutlined, SendRounded } from '@mui/icons-material';
import { api, errorMessage } from '../services/api';

const initials = (name = '') => name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
const formatDate = (value) => new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
export default function PostCard({ post: initialPost, user, onChange }) {
  const [post, setPost] = useState(initialPost);
  const [commentText, setCommentText] = useState('');
  const [sending, setSending] = useState(false);
  const [liking, setLiking] = useState(false);
  const [error, setError] = useState('');
  const liked = Boolean(user && post.likes.some((like) => String(like.userId) === String(user.id)));
  const toggleLike = async () => {
    if (liking || !user) return;
    setLiking(true); setError('');
    const oldLikes = post.likes;
    const nextLikes = liked ? oldLikes.filter((item) => String(item.userId) !== String(user.id)) : [...oldLikes, { userId: user.id, username: user.name }];
    setPost({ ...post, likes: nextLikes });
    try {
      const { data } = liked ? await api.delete(`/posts/${post._id}/like`) : await api.post(`/posts/${post._id}/like`);
      const updated = { ...post, likes: data.likes }; setPost(updated); onChange(updated);
    } catch (requestError) { setPost({ ...post, likes: oldLikes }); setError(errorMessage(requestError)); }
    finally { setLiking(false); }
  };
  const addComment = async (event) => {
    event.preventDefault();
    const text = commentText.trim();
    if (!text || sending) return;
    setSending(true); setError('');
    const optimistic = { _id: `pending-${Date.now()}`, userId: user.id, username: user.name, text, createdAt: new Date().toISOString(), pending: true };
    setPost((current) => ({ ...current, comments: [...current.comments, optimistic] })); setCommentText('');
    try {
      const { data } = await api.post(`/posts/${post._id}/comments`, { text });
      const updated = { ...post, comments: [...post.comments, data.comment] }; setPost(updated); onChange(updated);
    } catch (requestError) { setPost((current) => ({ ...current, comments: current.comments.filter((item) => item._id !== optimistic._id) })); setCommentText(text); setError(errorMessage(requestError)); }
    finally { setSending(false); }
  };
  return <article className="post-card card-surface">
    <header className="post-header"><Avatar className="person-avatar">{initials(post.username)}</Avatar><div className="post-author"><strong>{post.username}</strong><time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time></div><span className="post-badge">Community</span></header>
    {post.text && <p className="post-copy">{post.text}</p>}
    {post.imageUrl && <img className="post-image" src={post.imageUrl} alt={`Image shared by ${post.username}`} loading="lazy" />}
    <div className="post-stats"><span>{post.likes.length ? `${post.likes.length} ${post.likes.length === 1 ? 'person' : 'people'} liked this` : 'Be the first to like this'}</span><span>{post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}</span></div>
    <div className="post-actions"><Button className={liked ? 'action-button liked' : 'action-button'} startIcon={liking ? <CircularProgress size={16} /> : liked ? <Favorite /> : <FavoriteBorder />} onClick={toggleLike} disabled={liking}>{liked ? 'Liked' : 'Like'} <span className="action-count">{post.likes.length || ''}</span></Button><span className="action-label"><ModeCommentOutlined /> {post.comments.length} comments</span></div>
    {post.comments.length > 0 && <div className="comment-list">{post.comments.map((comment) => <div className="comment" key={comment._id}><Avatar className="comment-avatar">{initials(comment.username)}</Avatar><div className="comment-bubble"><strong>{comment.username}{comment.pending && <span className="pending-mark"> · sending</span>}</strong><p>{comment.text}</p>{!comment.pending && <time>{formatDate(comment.createdAt)}</time>}</div></div>)}</div>}
    {error && <div className="post-error" role="alert">{error}</div>}
    <Box component="form" className="comment-form" onSubmit={addComment}><Avatar className="comment-avatar current-avatar">{initials(user?.name)}</Avatar><TextField fullWidth size="small" placeholder="Write a kind comment…" value={commentText} onChange={(event) => setCommentText(event.target.value)} inputProps={{ maxLength: 1000, 'aria-label': 'Write a comment' }} /><IconButton type="submit" color="primary" disabled={!commentText.trim() || sending} aria-label="Send comment"><SendRounded fontSize="small" /></IconButton></Box>
  </article>;
}
