import { AppBar, Avatar, Box, Button, Toolbar, Typography } from '@mui/material';
import { AutoAwesome, LogoutRounded } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const initials = (name = '') => name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  return <AppBar position="sticky" elevation={0} className="topbar"><Toolbar className="topbar-inner">
    <Link className="brand" to="/feed"><span className="brand-mark"><AutoAwesome fontSize="small" /></span><span>gather<span className="brand-dot">.</span></span></Link>
    <Typography className="brand-tagline">A little more social</Typography>
    <Box sx={{ flex: 1 }} />
    {user && <><span className="nav-greeting">Hey, {user.name.split(' ')[0]}</span><Avatar className="nav-avatar">{initials(user.name)}</Avatar><Button className="logout-button" startIcon={<LogoutRounded />} onClick={() => { signOut(); navigate('/login'); }}>Sign out</Button></>}
  </Toolbar></AppBar>;
}
