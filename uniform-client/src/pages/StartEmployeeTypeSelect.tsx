
// src/pages/StartEmployeeTypeSelect.tsx
import {
    Box, Stack, Typography, Grid, Card, CardActionArea, CardContent,
    Chip, ToggleButtonGroup, ToggleButton
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import EngineeringIcon from '@mui/icons-material/Engineering';
import PersonIcon from '@mui/icons-material/Person';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { keyframes } from '@mui/system';
import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

type EmployeeType = 'office' | 'worker' | 'visitor';
const MOBILE_MAX_W = 420;

const gradientShift = keyframes`
  0% { background-position: 0% 50% }
  50% { background-position: 100% 50% }
  100% { background-position: 0% 50% }
`;
const float = keyframes`
  0% { transform: translateY(0) }
  50% { transform: translateY(-4px) }
  100% { transform: translateY(0) }
`;

// Đọc token theo auth.tsx
const hasToken = () => !!localStorage.getItem('token');

export default function StartEmployeeTypeSelect() {
    const nav = useNavigate();
    const { t, i18n } = useTranslation();

    const [lang, setLang] = useState<'vi' | 'en'>(
        (localStorage.getItem('lang') as 'vi' | 'en') || 'vi'
    );
    const [value, setValue] = useState<EmployeeType | null>(null);

    // Đồng bộ ngôn ngữ
    useEffect(() => {
        if (i18n.language !== lang) {
            i18n.changeLanguage(lang);
            localStorage.setItem('lang', lang);
            document.documentElement.setAttribute('lang', lang);
        }
    }, [lang, i18n]);

    // Title theo ngôn ngữ
    useEffect(() => {
        document.title = t('welcome.title', 'Chào mừng') + ' – Uniform';
    }, [t]);

    const items = useMemo(
        () => [
            { key: 'office' as const, title: t('start.emp.office.title'), desc: t('start.emp.office.desc'), icon: <BusinessIcon /> },
            { key: 'worker' as const, title: t('start.emp.worker.title'), desc: t('start.emp.worker.desc'), icon: <EngineeringIcon /> },
            { key: 'visitor' as const, title: t('start.emp.visitor.title'), desc: t('start.emp.visitor.desc'), icon: <PersonIcon /> }
        ],
        [t]
    );

    const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onPick = (emp: EmployeeType) => {
        setValue(emp);
        // ✅ Visitor: KHÔNG yêu cầu login
        if (emp === 'visitor') {
            nav(`/start/select-request-type?employeeType=${emp}`);
            return;
        }
        // Office/Worker: cần login trước khi vào bước 2
        if (!hasToken()) {
            const returnUrl = encodeURIComponent(`/start/select-request-type?employeeType=${emp}`);
            nav(`/login?returnUrl=${returnUrl}`);
            return;
        }
        nav(`/start/select-request-type?employeeType=${emp}`);
    };

    return (
        <Box
            sx={{
                minHeight: '100dvh',
                display: 'grid',
                gridTemplateRows: 'auto 1fr',
                px: 2,
                pt: 'max(12px, env(safe-area-inset-top))',
                pb: 'max(12px, env(safe-area-inset-bottom))',
                overflowX: 'hidden',
                background: (t) =>
                    t.palette.mode === 'light'
                        ? `radial-gradient(900px 500px at 10% -10%, rgba(0,169,122,.12), transparent 60%),
               radial-gradient(900px 500px at 110% 110%, rgba(11,61,46,.10), transparent 60%),
               ${t.palette.background.default}`
                        : t.palette.background.default
            }}
        >
            {/* Toggle ngôn ngữ trong mobile container để canh lề chuẩn */}
            <Stack direction="row" justifyContent="center" sx={{ pt: 0.5 }}>
                <Box sx={{ width: '100%', maxWidth: MOBILE_MAX_W, display: 'flex', justifyContent: 'flex-end' }}>
                    <ToggleButtonGroup
                        value={lang}
                        exclusive
                        size="small"
                        onChange={(_, v) => v && v !== lang && setLang(v)}
                        aria-label={t('language') as string}
                        sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 999,
                            '& .MuiToggleButton-root': { px: 1.25, border: 0 },
                            boxShadow: 1
                        }}
                    >
                        <ToggleButton value="vi" aria-label="Tiếng Việt">{t('vi')}</ToggleButton>
                        <ToggleButton value="en" aria-label="English">{t('en')}</ToggleButton>
                    </ToggleButtonGroup>
                </Box>
            </Stack>

            {/* Nội dung trong mobile container 420px */}
            <Stack spacing={2} sx={{ mt: 1.5, mx: 'auto', width: '100%', maxWidth: MOBILE_MAX_W }}>
                {/* Hero – dùng brand color từ theme (primary/secondary) */}
                <Stack spacing={1.25} alignItems="center">
                    <Chip label={t('start.step1', 'Bước 1/2')} size="small" sx={{ bgcolor: 'action.hover', fontWeight: 600 }} />
                    <Box
                        sx={{
                            width: '100%',
                            borderRadius: 3,
                            textAlign: 'center',
                            color: 'common.white',
                            p: { xs: 2.5, sm: 3 },
                            background: (t) =>
                                `linear-gradient(135deg, ${t.palette.primary.light} 0%,
                 ${t.palette.primary.main} 60%, ${t.palette.secondary.main} 100%)`,
                            backgroundSize: '200% 200%',
                            animation: prefersReduced ? 'none' : `${gradientShift} 10s ease infinite`
                        }}
                    >
                        <Typography variant="h5" fontWeight={800} sx={{ lineHeight: 1.2, mb: 0.75 }}>
                            {t('welcome.title')}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.95 }}>
                            {t('welcome.subtitle')}
                        </Typography>
                    </Box>
                </Stack>

                {/* Danh sách lựa chọn */}
                <Grid container spacing={1.25} sx={{ mt: 0.5 }}>
                    {items.map((it, idx) => {
                        const selected = value === it.key;
                        return (
                            <Grid item xs={12} key={it.key}>
                                <Card
                                    elevation={selected ? 4 : 1}
                                    sx={{
                                        borderRadius: 2,
                                        border: '1px solid',
                                        borderColor: selected ? 'primary.main' : 'divider',
                                        transition: 'transform .2s ease, box-shadow .2s ease, border-color .2s ease',
                                        '&:active': { transform: 'scale(0.998)' }
                                    }}
                                >
                                    <CardActionArea onClick={() => onPick(it.key)} aria-label={it.title}>
                                        <CardContent sx={{ display: 'flex', gap: 1.5, alignItems: 'center', py: 1.5 }}>
                                            <Box
                                                aria-hidden
                                                sx={{
                                                    width: 44, height: 44, borderRadius: 1.5,
                                                    bgcolor: 'action.hover',
                                                    display: 'grid', placeItems: 'center',
                                                    color: selected ? 'primary.main' : 'text.primary',
                                                    animation: `${float} 3.2s ease-in-out ${idx * 0.12}s infinite`
                                                }}
                                            >
                                                {it.icon}
                                            </Box>
                                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                                <Typography variant="subtitle1" fontWeight={800} noWrap>{it.title}</Typography>
                                                <Typography variant="body2" color="text.secondary" noWrap>{it.desc}</Typography>
                                            </Box>
                                            {selected && <CheckCircleRoundedIcon color="primary" sx={{ flexShrink: 0 }} />}
                                        </CardContent>
                                    </CardActionArea>
                                </Card>
                            </Grid>
                        );
                    })}
                </Grid>
            </Stack>
        </Box>
    );
}