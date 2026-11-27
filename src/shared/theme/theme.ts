import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#52651b', contrastText: '#ffffff' },
    secondary: { main: '#e75c43', contrastText: '#20221c' },
    background: { default: '#f3f1e8', paper: '#efede4' },
    text: { primary: '#20221c', secondary: '#5b5d54' },
  },
  typography: {
    fontFamily: '"DM Sans", Arial, sans-serif',
    h1: { fontFamily: 'Manrope, Arial, sans-serif' },
    h2: { fontFamily: 'Manrope, Arial, sans-serif' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 4 },
});
