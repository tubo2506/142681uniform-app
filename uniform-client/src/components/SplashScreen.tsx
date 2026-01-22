
// src/components/SplashScreen.tsx
import { Box, Stack, Typography, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { BRAND } from '../brand/brand';
import './splash.css';

export default function SplashScreen({
    lang = 'vi',
    progress = undefined, // có thể truyền % nếu preload có tiến độ
}: { lang?: 'vi' | 'en'; progress?: number }) {
    const { t, i18n } = useTranslation();
    const tagline =
        lang === 'vi' || i18n.language === 'vi' ? BRAND.taglineVI : BRAND.taglineEN;

    return (
        <Box className="splash-root" role="dialog" aria-label="Welcome screen">
            <Box className="splash-float" />
            <Stack className="splash-card" spacing={1.25} sx={{ minWidth: 260, maxWidth: 340 }}>
                {BRAND.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={BRAND.logoUrl}
                        alt={`${BRAND.name} logo`}
                        style={{ width: 72, height: 72, objectFit: 'contain', margin: '0 auto' }}
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                    />
                ) : null}

                <Typography variant="h6" fontWeight={800} sx={{ color: 'primary.main' }}>
                    {BRAND.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {tagline}
                </Typography>

                <Stack alignItems="center" sx={{ pt: 1 }}>
                    {typeof progress === 'number' ? (
                        <Typography variant="caption" color="text.secondary">
                            {Math.round(progress)}%
                        </Typography>
                    ) : (
                        <CircularProgress size={24} sx={{ color: 'primary.main' }} />
                    )}
                </Stack>
            </Stack>
        </Box>
    );
}
