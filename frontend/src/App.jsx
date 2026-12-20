import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Feed from './pages/Feed';
import './styles.css';

const theme = createTheme({ palette: { mode: 'light', primary: { main: '#5966d8', dark: '#4350c2', contrastText: '#fff' }, secondary: { main: '#df7e69' }, background: { default: '#f7f8fc', paper: '#fff' }, text: { primary: '#292c3b', secondary: '#777c8c' } }, typography: { fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', button: { textTransform: 'none', fontWeight: 650 } }, shape: { borderRadius: 14 }, components: { MuiButton: { styleOverrides: { root: { borderRadius: 10, padding: '10px 18px' } } }, MuiTextField: { defaultProps: { variant: 'outlined' } } } });
export default function App() { return <ThemeProvider theme={theme}><CssBaseline /><BrowserRouter><AuthProvider><Routes><Route path="/" element={<Navigate to="/feed" replace />} /><Route path="/login" element={<Login />} /><Route path="/signup" element={<Signup />} /><Route path="/feed" element={<ProtectedRoute><Feed /></ProtectedRoute>} /><Route path="*" element={<Navigate to="/feed" replace />} /></Routes></AuthProvider></BrowserRouter></ThemeProvider>; }
