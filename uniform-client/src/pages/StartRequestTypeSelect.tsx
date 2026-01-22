
// src/pages/StartRequestTypeSelect.tsx
import {
    Box, Stack, Typography, Grid, Card, CardActionArea, CardContent,
    Chip, ToggleButtonGroup, ToggleButton, Alert, Button
} from '@mui/material';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import ChangeCircleRoundedIcon from '@mui/icons-material/ChangeCircleRounded';
import TimelapseRoundedIcon from '@mui/icons-material/TimelapseRounded';
import AssignmentTurnedInRoundedIcon from '@mui/icons-material/AssignmentTurnedInRounded';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import { keyframes } from '@mui/system';
import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams, Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useProfile } from '../api/hooks';

type EmployeeType = 'office' | 'worker' | 'visitor';
type RequestType = 'new' | 'replacement' | 'new_long' | 'new_short' | 'replacement_long';
const MOBILE_MAX_W = 420;

const float = keyframes`
  0% { transform: translateY(0) }
  50% { transform: translateY(-4px) }
  100% { transform: translateY(0) }
`;

const hasToken = () => !!localStorage.getItem('token');

export default function StartRequestTypeSelect() {
    const nav = useNavigate();
    const loc = useLocation();
    const { t, i18n } = useTranslation();





    const [sp] = useSearchParams();
    const employeeType = sp.get('employeeType') as EmployeeType | null;
    if (!employeeType) return <Navigate to="/start/select-employee-type" replace />;

    // ✅ Guard: chỉ Office/Worker mới yêu cầu login
    useEffect(() => {
        if ((employeeType === 'office' || employeeType === 'worker') && !hasToken()) {
            const returnUrl = encodeURIComponent(loc.pathname + loc.search);
            nav(`/login?returnUrl=${returnUrl}`);
        }
    }, [employeeType, loc.pathname, loc.search, nav]);

    const [lang, setLang] = useState<'vi' | 'en'>(
        (localStorage.getItem('lang') as 'vi' | 'en') || 'vi'
    );

    // Đồng bộ ngôn ngữ (không phụ thuộc t)
    useEffect(() => {
        if (i18n.language !== lang) {
            i18n.changeLanguage(lang);
            localStorage.setItem('lang', lang);
            document.documentElement.setAttribute('lang', lang);
        }
    }, [lang, i18n]);

    // Title theo ngôn ngữ
    useEffect(() => {
        document.title = t('start.req.title', 'Chọn loại yêu cầu') + ' – Uniform';
    }, [t]);

    const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ✅ Chỉ fetch profile khi KHÔNG phải visitor và đã có token
    const profileEnabled = employeeType !== 'visitor' && !!localStorage.getItem('token');
    const { data: profile } = useProfile(profileEnabled);

    // Cho phép “Thay thế” khi có dấu hiệu đã được cấp trước đó (có size)
    const canReplacement =
        employeeType !== 'visitor' &&
        !!(profile?.shirtSize || profile?.pantSize || profile?.shoeSize);

    type CardDef = { key: RequestType; title: string; desc: string; icon: JSX.Element };
    const cards: CardDef[] = useMemo(() => {
        if (employeeType === 'worker') {
            const arr: CardDef[] = [
                {
                    key: 'new', title: t('start.req.new.title', 'Cấp mới'),
                    desc: t('start.req.new.desc', 'Cấp lần đầu / bổ sung'), icon: <AddCircleOutlineRoundedIcon />
                }
            ];
            if (canReplacement) {
                arr.push({
                    key: 'replacement',
                    title: t('start.req.replacement.title', 'Thay thế'),
                    desc: t('start.req.replacement.desc', 'Hư hỏng / mất / đổi size'),
                    icon: <ChangeCircleRoundedIcon />
                });
            }
            return arr;
        }
        if (employeeType === 'office') {
            const arr: CardDef[] = [
                {
                    key: 'new_long', title: t('start.req.new_long.title', 'Cấp mới (Dài hạn)'),
                    desc: t('start.req.new_long.desc', 'Áp dụng cho nhân sự dài hạn'),
                    icon: <AssignmentTurnedInRoundedIcon />
                },
                {
                    key: 'new_short', title: t('start.req.new_short.title', 'Cấp mới (Ngắn hạn)'),
                    desc: t('start.req.new_short.desc', 'Thời vụ/contract ngắn hạn'),
                    icon: <TimelapseRoundedIcon />
                }
            ];
            if (canReplacement) {
                arr.push({
                    key: 'replacement_long',
                    title: t('start.req.replacement_long.title', 'Thay thế (Dài hạn)'),
                    desc: t('start.req.replacement_long.desc', 'Chỉ áp dụng dài hạn'),
                    icon: <ChangeCircleRoundedIcon />
                });
            }
            return arr;
        }
        // visitor
        return [
            {
                key: 'new_short', title: t('start.req.new_short.title', 'Cấp mới (Ngắn hạn)'),
                desc: t('start.req.new_short.desc', 'Khách/đối tác/nhà thầu'),
                icon: <TimelapseRoundedIcon />
            }
        ];
    }, [employeeType, t, canReplacement]);

    const empLabel =
        employeeType === 'worker' ? t('start.emp.worker.title', 'Công nhân')
            : employeeType === 'office' ? t('start.emp.office.title', 'Văn phòng')
                : t('start.emp.visitor.title', 'Khách');

    const goCreate = (rt: RequestType) =>
        nav(`/requests/new?employeeType=${employeeType}&requestType=${rt}`);

    return (
        <Box
            sx={{
                minHeight: '100dvh',
                px: 2,
                pt: 'max(12px, env(safe-area-inset-top))',
                pb: 'max(12px, env(safe-area-inset-bottom))',
                display: 'grid',
                gridTemplateRows: 'auto auto 1fr',
                overflowX: 'hidden',
                background: (t) =>
                    t.palette.mode === 'light'
                        ? `radial-gradient(900px 500px at 10% -10%, rgba(0,169,122,.12), transparent 60%),
               radial-gradient(900px 500px at 110% 110%, rgba(11,61,46,.10), transparent 60%),
               ${t.palette.background.default}`
                        : t.palette.background.default
            }}
        >
            {/* Top bar: Back + Language trong mobile container */}
            <Stack direction="row" alignItems="center" justifyContent="center">
                <Box sx={{ width: '100%', maxWidth: MOBILE_MAX_W, display: 'flex', justifyContent: 'space-between' }}>
                    <Button
                        onClick={() => nav(-1)}
                        color="inherit"
                        startIcon={<ArrowBackIosNewRoundedIcon fontSize="small" />}
                        sx={{ textTransform: 'none' }}
                    >
                        {t('actions.back', 'Quay lại')}
                    </Button>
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

            {/* Header */}
            <Stack spacing={0.5} sx={{ textAlign: 'center', mt: 1.5, mx: 'auto', width: '100%', maxWidth: MOBILE_MAX_W }}>
                <Chip label={t('start.step2', 'Bước 2/2')} size="small" sx={{ bgcolor: 'action.hover', fontWeight: 600 }} />
                <Typography variant="h6" fontWeight={700}>{t('start.req.title', 'Chọn loại yêu cầu')}</Typography>
                <Typography variant="body2" color="text.secondary">
                    {t('start.req.subtitle', { emp: empLabel })}
                </Typography>
            </Stack>

            {/* Helper + Cards */}
            <Stack spacing={1.25} sx={{ mt: 1.5, mx: 'auto', width: '100%', maxWidth: MOBILE_MAX_W }}>
                <Alert severity="info">{t('start.req.helper')}</Alert>
                <Grid container spacing={1.25}>
                    {cards.map((c, idx) => (
                        <Grid item xs={12} key={c.key}>
                            <Card
                                elevation={1}
                                sx={{
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    transition: 'transform .2s ease, box-shadow .2s ease, border-color .2s ease',
                                    '&:active': { transform: 'scale(0.998)' }
                                }}
                            >
                                <CardActionArea onClick={() => goCreate(c.key)} aria-label={c.title}>
                                    <CardContent sx={{ display: 'flex', gap: 1.5, alignItems: 'center', py: 1.5 }}>
                                        <Box
                                            aria-hidden
                                            sx={{
                                                width: 44, height: 44, borderRadius: 1.5,
                                                bgcolor: 'action.hover',
                                                display: 'grid', placeItems: 'center',
                                                animation: prefersReduced ? 'none' : `${float} 3.2s ease-in-out ${idx * 0.12}s infinite`
                                            }}
                                        >
                                            {c.icon}
                                        </Box>
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography variant="subtitle1" fontWeight={800} noWrap>{c.title}</Typography>
                                            <Typography variant="body2" color="text.secondary" noWrap>{c.desc}</Typography>
                                        </Box>
                                    </CardContent>
                                </CardActionArea>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Stack>
        </Box>
    );
}
