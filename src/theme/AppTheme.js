import { createTheme } from '@mui/material/styles';

const appTheme = createTheme({
  palette: {
    primary: {
      main: '#D81B60', // Rose/Pink
      light: '#EC407A',
      dark: '#AD1457',
      contrastText: '#fff',
    },
    secondary: {
      main: '#D4AF37', // Gold
      light: '#E6C35C',
      dark: '#A38426',
      contrastText: '#000',
    },
    background: {
      default: '#F5F5F5', // Soft light gray
      paper: '#FFFFFF',
    },
    text: {
      primary: '#333333',
      secondary: '#666666',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Lato", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 500,
    },
    h2: {
      fontWeight: 500,
    },
    h3: {
      fontWeight: 500,
    },
    button: {
      textTransform: 'none', // Elegant, not all-caps
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12, // More rounded/soft
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 24, // Pill shape for buttons
          padding: '8px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(45deg, #D81B60 30%, #EC407A 90%)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 8px 24px rgba(0,0,0,0.05)', // Soft shadow
          border: '1px solid rgba(0,0,0,0.02)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
          backgroundColor: '#FFFFFF',
          color: '#333333',
        },
      },
    },
  },
});

export default appTheme;
