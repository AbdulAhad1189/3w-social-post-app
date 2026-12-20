import { Navigate, useLocation } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <Box className="center-state"><CircularProgress /></Box>;
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
