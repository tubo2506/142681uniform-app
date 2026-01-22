
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

const brand = {
    primary: '#00A97A',     // màu brand bạn cung cấp
    primaryDark: '#008A63', // ~15–20% đậm hơn
    primaryLight: '#3BC19A',
    secondary: '#0B3D2E'
};

let theme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: brand.primary, dark: brand.primaryDark, light: brand.primaryLight, contrastText: '#FFFFFF' },
        secondary: { main: brand.secondary, contrastText: '#FFFFFF' },
        background: { default: '#F6FAF9', paper: '#FFFFFF' }
    },
    shape: { borderRadius: 12 },
    components: {
        MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, borderRadius: 12 } } },
        MuiToggleButton: { styleOverrides: { root: { border: 0, '&.Mui-selected': { background: brand.primary, color: '#fff' } } } },
        MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
        MuiCard: { styleOverrides: { root: { border: '1px solid', borderColor: '#E5E7EB' } } }
    },
    typography: {
        fontFamily: `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans"`
    }
});

theme = responsiveFontSizes(theme);
export default theme;
