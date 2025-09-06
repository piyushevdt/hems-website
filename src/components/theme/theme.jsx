// theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1D3557',  // Navy Blue
    },
    secondary: {
      main: '#457B9D',  // Slate Gray
    },
    error: {
      main: '#E63946',  // Red for error
    },
    success: {
      main: '#2A9D8F',  // Green for success
    },
    background: {
      default: '#fff',  // Light Gray
    },
    text: {
      primary: '#343A40',  // Dark Gray
      secondary: '#457B9D',  // Slate Gray
      white: '#ffffff',  // Slate Gray
    },
    accent: {
      gold: '#E9C46A',  // Gold for accents
    }
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
  },
});

export default theme;
