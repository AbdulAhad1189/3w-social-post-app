import { useRef, useState } from 'react';
import { Alert, Avatar, Box, Button, CircularProgress, IconButton, TextField, Tooltip } from '@mui/material';
import { CloseRounded, ImageOutlined, SendRounded } from '@mui/icons-material';
import { api, errorMessage } from '../services/api';

export default function PostComposer({ user, onCreated }) {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const chooseImage = (event) => {
    const next = event.target.files?.[0];
    event.target.value = '';
    if (!next) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(next.type)) { setError('Choose a JPG, PNG, WebP, or GIF image.'); return; }
    if (next.size > 5 * 1024 * 1024) { setError('Images must be 5 MB or smaller.'); return; }
    setError(''); setFile(next); setPreview(URL.createObjectURL(next));
  };
  const removeImage = () => { if (preview) URL.revokeObjectURL(preview); setFile(null); setPreview(''); };
  const submit = async (event) => {
    event.preventDefault();
    if (!text.trim() && !file) { setError('Add a thought or choose an image first.'); return; }
    setLoading(true); setError('');
    try {
      const body = new FormData();
      if (text.trim()) body.append('text', text.trim());
      if (file) body.append('image', file);
      const { data } = await api.post('/posts', body);
      onCreated(data.post); setText(''); removeImage();
    } catch (requestError) { setError(errorMessage(requestError)); }
    finally { setLoading(false); }
  };
  return <Box component="form" onSubmit={submit} className="composer card-surface">
    <div className="composer-heading"><Avatar className="person-avatar">{user.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</Avatar><div><strong>Share a little something</strong><span>Your corner of the internet</span></div></div>
    <TextField className="composer-input" multiline minRows={2} maxRows={6} fullWidth placeholder="What’s on your mind today?" value={text} onChange={(event) => { setText(event.target.value); if (error) setError(''); }} inputProps={{ maxLength: 2000, 'aria-label': 'Post text' }} />
    {preview && <div className="image-preview"><img src={preview} alt="Selected upload preview" /><IconButton aria-label="Remove image" className="remove-image" onClick={removeImage}><CloseRounded /></IconButton></div>}
    {error && <Alert severity="error" className="inline-alert">{error}</Alert>}
    <div className="composer-footer"><input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={chooseImage} /><Tooltip title="Add an image"><Button className="image-button" startIcon={<ImageOutlined />} onClick={() => inputRef.current?.click()}>Photo</Button></Tooltip><span className="char-count">{text.length}/2000</span><Button variant="contained" type="submit" disableElevation disabled={loading || (!text.trim() && !file)} endIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SendRounded />}>Post</Button></div>
  </Box>;
}
