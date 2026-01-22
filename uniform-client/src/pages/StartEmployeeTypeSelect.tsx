
import {
    Box,
    Stack,
    Typography,
    Grid,
    Card,
    CardActionArea,
    CardContent,
    Chip,
    ToggleButtonGroup,
    ToggleButton,
    Paper,
    Stepper,
    Step,
    StepLabel,
    LinearProgress,
    StepConnector
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import EngineeringIcon from '@mui/icons-material/Engineering';
import PersonIcon from '@mui/icons-material/Person';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { keyframes, styled } from '@mui/system';
import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme, alpha } from '@mui/material/styles';

/* ====================== CONFIG ====================== */
type EmployeeType = 'office' | 'worker' | 'visitor';

const DESKTOP_MAX_W = 1320;                  // bề rộng page desktop
const SAFE_LEFT = 10;                       // stepper cách trái (logo) ~ 80px
const SAFE_RIGHT = 12;                       // stepper cách phải (toggle) ~ 96px
const TOGGLE_FIXED_TOP = { md: 16, lg: 18 };
const TOGGLE_FIXED_RIGHT = { md: 20, lg: 24 };
const DESKTOP_TOP_SPACER = 56;               // spacer để desktop không bị toggle che
const MOBILE_PROGRESS_H = 3;                // chiều cao thanh progress mobile (px)

/* ====================== ANIMATIONS ====================== */
const gradientShift = keyframes`
  0%   { background-position: 0% 50% }
  50%  { background-position: 100% 50% }
  100% { background-position: 0% 50% }
`;
const float = keyframes`
  0%   { transform: translateY(0) }
  50%  { transform: translateY(-4px) }
  100% { transform: translateY(0) }
`;

/* ====================== HELPERS ====================== */
const hasToken = () => !!localStorage.getItem('token');

// StepConnector “tô màu” khi active/completed
const ColoredConnector = styled(StepConnector)(({ theme }) => ({
    ['& .MuiStepConnector-line']: {
        height: 3,
        border: 0,
        borderRadius: 2,
        backgroundColor: theme.palette.action.disabledBackground
    },
    ['&.Mui-active .MuiStepConnector-line']: {
        backgroundColor: theme.palette.primary.main
    },
    ['&.Mui-completed .MuiStepConnector-line']: {
        backgroundColor: theme.palette.primary.main
    }
}));

export default function StartEmployeeTypeSelect() {
    const nav = useNavigate();
    const { t, i18n } = useTranslation();
    const [lang, setLang] = useState<'vi' | 'en'>((localStorage.getItem('lang') as 'vi' | 'en') || 'vi');
    const [value, setValue] = useState<EmployeeType | null>(null);

    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
    const isXL = useMediaQuery(theme.breakpoints.up('xl'));

    const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        if (i18n.language !== lang) {
            i18n.changeLanguage(lang);
            localStorage.setItem('lang', lang);
            document.documentElement.setAttribute('lang', lang);
        }
    }, [lang, i18n]);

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

    const onPick = (emp: EmployeeType) => {
        setValue(emp);
        if (emp === 'visitor') { nav(`/start/select-request-type?employeeType=${emp}`); return; }
        if (!hasToken()) {
            const returnUrl = encodeURIComponent(`/start/select-request-type?employeeType=${emp}`);
            nav(`/login?returnUrl=${returnUrl}`); return;
        }
        nav(`/start/select-request-type?employeeType=${emp}`);
    };

    return (
        <Box
            sx={{
                boxSizing: 'border-box',
                minHeight: '100dvh',
                display: 'grid',
                gridTemplateRows: 'auto 1fr',
                overflowX: 'clip', // chặn kéo ngang nhưng vẫn cho bóng đổ hiển thị
                px: { xs: 2, md: 3 },
                pt: 'max(12px, env(safe-area-inset-top))',
                pb: 'max(12px, env(safe-area-inset-bottom))',
                background: (t) =>
                    t.palette.mode === 'light'
                        ? `radial-gradient(900px 500px at 10% -10%, rgba(0,169,122,.10), transparent 60%),
               radial-gradient(900px 500px at 110% 110%, rgba(11,61,46,.08), transparent 60%),
               ${t.palette.background.default}`
                        : t.palette.background.default
            }}
        >
            {/* ===== Toggle ngôn ngữ (desktop: fixed – cân logo; mobile: trong flow) ===== */}
            {isDesktop ? (
                <Box sx={{ position: 'fixed', top: TOGGLE_FIXED_TOP, right: TOGGLE_FIXED_RIGHT, zIndex: 1100 }}>
                    <ToggleButtonGroup
                        value={lang}
                        exclusive
                        size="small"
                        onChange={(_, v) => v && v !== lang && setLang(v)}
                        aria-label={t('language') as string}
                        sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 999,
                            '& .MuiToggleButton-root': { px: 1.25, border: 0, whiteSpace: 'nowrap' },
                            boxShadow: 1
                        }}
                    >
                        <ToggleButton value="vi" aria-label="Tiếng Việt">{t('vi')}</ToggleButton>
                        <ToggleButton value="en" aria-label="English">{t('en')}</ToggleButton>
                    </ToggleButtonGroup>
                </Box>
            ) : (
                <Box
                    sx={{
                        width: '100%',
                        mx: 'auto',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        alignItems: 'center',
                        mb: 0.75 // giảm khoảng trống trước progress
                    }}
                >
                    <ToggleButtonGroup
                        value={lang}
                        exclusive
                        size="small"
                        onChange={(_, v) => v && v !== lang && setLang(v)}
                        aria-label={t('language') as string}
                        sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 999,
                            '& .MuiToggleButton-root': { px: 1.25, border: 0, whiteSpace: 'nowrap' },
                            boxShadow: 1
                        }}
                    >
                        <ToggleButton value="vi" aria-label="Tiếng Việt">{t('vi')}</ToggleButton>
                        <ToggleButton value="en" aria-label="English">{t('en')}</ToggleButton>
                    </ToggleButtonGroup>
                </Box>
            )}

            {/* ===== Spacer desktop để nội dung không bị toggle/ logo che ===== */}
            <Box sx={{ display: { xs: 'none', md: 'block' }, height: DESKTOP_TOP_SPACER }} />

            {/* ===== Mobile: progress FIXED, sát mép trên, full-bleed, không mốc/ chữ ===== */}
            <Box
                sx={{
                    display: { xs: 'block', md: 'none' },
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1300
                }}
            >
                <LinearProgress
                    variant="determinate"
                    value={25}
                    sx={{
                        height: MOBILE_PROGRESS_H,
                        borderRadius: 0,
                        bgcolor: 'action.hover',
                        '& .MuiLinearProgress-bar': { bgcolor: 'primary.main' }
                    }}
                    aria-hidden
                />
            </Box>

            {/* ===== Content container ===== */}
            <Box
                sx={{
                    mx: 'auto',
                    width: '100%',
                    maxWidth: { xs: '100%', md: DESKTOP_MAX_W },
                    mt: { xs: 0.25, md: 0 }, // mobile: thu nhỏ khoảng trống sau progress
                    overflowX: 'visible'
                }}
            >
                {/* ===== Process (desktop only) ===== */}
                {isDesktop && (
                    <Box sx={{ mb: 3, pl: { md: SAFE_LEFT }, pr: { md: SAFE_RIGHT } }}>
                        <Stepper
                            activeStep={0}
                            connector={<ColoredConnector />}
                            sx={{
                                '& .MuiStepLabel-label': { typography: 'caption', color: 'text.secondary', whiteSpace: 'nowrap' },
                                '& .MuiStepIcon-root': {
                                    color: 'action.disabledBackground',
                                    '&.Mui-active,&.Mui-completed': { color: 'primary.main' }
                                }
                            }}
                        >
                            <Step><StepLabel>{t('process.step.employee')}</StepLabel></Step>
                            <Step><StepLabel>{t('process.step.requestType')}</StepLabel></Step>
                            <Step><StepLabel>{t('process.step.requestInfo')}</StepLabel></Step>
                            <Step><StepLabel>{t('process.step.submit')}</StepLabel></Step>
                        </Stepper>

                        <LinearProgress
                            variant="determinate"
                            value={25}
                            sx={{ mt: 1, height: 6, borderRadius: 999, bgcolor: 'action.hover', '& .MuiLinearProgress-bar': { bgcolor: 'primary.main' } }}
                            aria-label="Process progress"
                        />
                    </Box>
                )}

                {/* ===== Desktop: 6/6; hero cao = list ===== */}
                {isDesktop ? (
                    <Grid container spacing={3} alignItems="stretch">
                        {/* LEFT hero */}
                        <Grid item xs={12} md={6} sx={{ display: 'flex' }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    height: '100%',
                                    borderRadius: 2,
                                    color: 'common.white',
                                    p: 3.2,
                                    background: (t) =>
                                        `linear-gradient(135deg, ${t.palette.primary.light} 0%,
                                      ${t.palette.primary.main} 60%, ${t.palette.secondary.main} 100%)`,
                                    backgroundSize: '200% 200%',
                                    animation: prefersReduced ? 'none' : `${gradientShift} 10s ease infinite`,
                                    boxShadow: (t) => `0 16px 36px ${alpha(t.palette.primary.main, 0.22)}`
                                }}
                            >
                                <Chip
                                    label={t('process.stepLabel', { n: 1, total: 4 })}
                                    size="small"
                                    sx={{ bgcolor: alpha('#fff', 0.18), fontWeight: 700, color: '#fff' }}
                                />

                                <Box sx={{ mt: 2, maxWidth: 640 }}>
                                    <Typography
                                        variant={isXL ? 'h3' : 'h4'}
                                        fontWeight={900}
                                        sx={{
                                            lineHeight: 1.15,
                                            wordBreak: 'normal',
                                            overflowWrap: 'break-word',
                                            hyphens: 'auto',
                                            textWrap: 'balance' as any
                                        }}
                                    >
                                        {t('welcome.title')}
                                    </Typography>
                                    <Typography variant="body1" sx={{ opacity: 0.98, mt: 1 }}>
                                        {t('welcome.subtitle')}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        mt: 2.5,
                                        p: 1.25,
                                        borderRadius: 2,
                                        bgcolor: alpha('#fff', 0.16),
                                        color: '#fff',
                                        fontSize: 13.2,
                                        lineHeight: 1.55,
                                        maxWidth: 560
                                    }}
                                >
                                    {t('start.req.helper')}
                                </Box>
                            </Paper>
                        </Grid>

                        {/* RIGHT list – md: 1 cột; xl: 2 cột */}
                        <Grid item xs={12} md={6} role="list" aria-label={t('start.emp.title') as string}>
                            <Grid container spacing={2.25}>
                                {items.map((it, idx) => {
                                    const selected = value === it.key;
                                    return (
                                        <Grid item xs={12} xl={6} key={it.key} role="listitem">
                                            <Card
                                                elevation={selected ? 4 : 1}
                                                sx={{
                                                    height: '100%',
                                                    borderRadius: 2,
                                                    border: '1px solid',
                                                    borderColor: selected ? 'primary.main' : 'divider',
                                                    transition: 'transform .18s ease, box-shadow .18s ease, border-color .18s ease',
                                                    '&:hover': {
                                                        transform: 'translateY(-2px)',
                                                        boxShadow: 4,
                                                        borderColor: selected ? 'primary.main' : alpha(theme.palette.primary.main, 0.35)
                                                    }
                                                }}
                                            >
                                                <CardActionArea onClick={() => onPick(it.key)} aria-label={`${it.title} – ${it.desc}`} sx={{ height: '100%' }}>
                                                    <CardContent sx={{ display: 'flex', gap: 1.75, alignItems: 'center', py: 2, minHeight: 96 }}>
                                                        <Box
                                                            aria-hidden
                                                            sx={{
                                                                width: 48,
                                                                height: 48,
                                                                borderRadius: 1.5,
                                                                bgcolor: alpha(theme.palette.primary.main, 0.06),
                                                                display: 'grid',
                                                                placeItems: 'center',
                                                                color: selected ? 'primary.main' : 'text.primary',
                                                                animation: `${float} 3.2s ease-in-out ${idx * 0.12}s infinite`
                                                            }}
                                                        >
                                                            {it.icon}
                                                        </Box>
                                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                                            <Typography
                                                                variant="subtitle1"
                                                                fontWeight={800}
                                                                sx={{
                                                                    display: '-webkit-box',
                                                                    WebkitLineClamp: 2,
                                                                    WebkitBoxOrient: 'vertical',
                                                                    overflow: 'hidden'
                                                                }}
                                                            >
                                                                {it.title}
                                                            </Typography>
                                                            <Typography
                                                                variant="body2"
                                                                color="text.secondary"
                                                                sx={{
                                                                    mt: 0.25,
                                                                    display: '-webkit-box',
                                                                    WebkitLineClamp: 2,
                                                                    WebkitBoxOrient: 'vertical',
                                                                    overflow: 'hidden'
                                                                }}
                                                            >
                                                                {it.desc}
                                                            </Typography>
                                                        </Box>
                                                        {selected && <CheckCircleRoundedIcon color="primary" sx={{ flexShrink: 0 }} />}
                                                    </CardContent>
                                                </CardActionArea>
                                            </Card>
                                        </Grid>
                                    );
                                })}
                            </Grid>
                        </Grid>
                    </Grid>
                ) : (
                    // ===== Mobile: 100% width, không overflow; text không bị “mất” bên phải =====
                    <Stack spacing={2}>
                        <Stack spacing={1.1} alignItems="center">
                            {/* Không render Stepper trên mobile; chỉ giữ chip nho nhỏ nếu bạn thích */}
                            <Chip label={t('process.stepLabel', { n: 1, total: 4 })} size="small" sx={{ bgcolor: 'action.hover', fontWeight: 600 }} />

                            <Box
                                sx={{
                                    width: '100%',
                                    borderRadius: 3,
                                    textAlign: 'center',
                                    color: 'common.white',
                                    p: { xs: 2.25, sm: 3 },
                                    background: (t) =>
                                        `linear-gradient(135deg, ${t.palette.primary.light} 0%,
                                      ${t.palette.primary.main} 60%, ${t.palette.secondary.main} 100%)`,
                                    backgroundSize: '200% 200%',
                                    animation: prefersReduced ? 'none' : `${gradientShift} 10s ease infinite`
                                }}
                            >
                                <Typography variant="h6" fontWeight={900} sx={{ lineHeight: 1.2, mb: 0.5 }}>
                                    {t('welcome.title')}
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.95 }}>
                                    {t('welcome.subtitle')}
                                </Typography>
                            </Box>
                        </Stack>

                        {/* Grid mobile: KHÔNG overflow hidden; thêm padding phải nhỏ cho an toàn */}
                        <Grid container spacing={1.25} sx={{ mt: 0.25, overflow: 'visible' }}>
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
                                            <CardActionArea onClick={() => onPick(it.key)} aria-label={`${it.title} – ${it.desc}`}>
                                                <CardContent
                                                    sx={{
                                                        display: 'flex',
                                                        gap: 1.25,
                                                        alignItems: 'center',
                                                        py: 1.25,
                                                        pr: 1.25,     // 👉 nới nhẹ khoảng phải để chữ không chạm viền / bị “ăn”
                                                        minHeight: 82
                                                    }}
                                                >
                                                    <Box
                                                        aria-hidden
                                                        sx={{
                                                            width: 42,
                                                            height: 42,
                                                            borderRadius: 1.5,
                                                            bgcolor: 'action.hover',
                                                            display: 'grid',
                                                            placeItems: 'center',
                                                            color: selected ? 'primary.main' : 'text.primary',
                                                            animation: `${float} 3.2s ease-in-out ${idx * 0.12}s infinite`
                                                        }}
                                                    >
                                                        {it.icon}
                                                    </Box>

                                                    <Box sx={{ flex: 1, minWidth: 0 }}>
                                                        {/* 👉 KHÔNG noWrap nữa; dùng line-clamp 2 dòng để không bị “mất” nội dung */}
                                                        <Typography
                                                            variant="subtitle1"
                                                            fontWeight={800}
                                                            sx={{
                                                                display: '-webkit-box',
                                                                WebkitLineClamp: 2,
                                                                WebkitBoxOrient: 'vertical',
                                                                overflow: 'hidden'
                                                            }}
                                                        >
                                                            {it.title}
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                            sx={{
                                                                mt: 0.15,
                                                                display: '-webkit-box',
                                                                WebkitLineClamp: 2,
                                                                WebkitBoxOrient: 'vertical',
                                                                overflow: 'hidden'
                                                            }}
                                                        >
                                                            {it.desc}
                                                        </Typography>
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
                )}
            </Box>
        </Box>
    );
}
