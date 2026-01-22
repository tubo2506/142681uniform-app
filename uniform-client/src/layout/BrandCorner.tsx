
import { Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import logoUrl from '../assets/Logo_Claim A4_RGB_Green.svg'; 

export default function BrandCorner() {
    return (
        <Box sx={{ position: 'fixed', top: 16, left: 20, zIndex: 1200 }}>
            <Box
                component={RouterLink}
                to="/"
                aria-label="Go to home"
                sx={{ display: 'inline-block', lineHeight: 0, '&:hover': { opacity: 0.9 } }}
            >
                <Box component="img" src={logoUrl} alt="Company logo"
                    sx={{ height: { md: 22, lg: 26 }, width: 'auto', display: 'block' }} />
            </Box>
        </Box>
    );
}
