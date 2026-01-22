
// src/pages/Login.tsx
import { useEffect, useMemo, useState } from 'react';
import {
    Box, Button, Paper, Stack, TextField, Typography, Alert
} from '@mui/material';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import { useLocation, useNavigate } from 'react-router-dom';
import { login as apiLogin } from '../auth/auth';

const MOBILE_MAX_W = 420;
const hasToken = () => !!localStorage.getItem('token');

export default function LoginPage() {
    const nav = useNavigate();
    const loc = useLocation();

    const sp = useMemo(() => new URLSearchParams(loc.search), [loc.search]);
    const rawReturnUrl = sp.get('returnUrl') || '';
    const decoded = (() => { try { return decodeURIComponent(rawReturnUrl); } catch { return rawReturnUrl; } })();
    const safeReturnUrl = decoded.startsWith('/') ? decoded : '/home';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [err, setErr] = useState<string | null>(null);

    useEffect(() => {
        if (hasToken()) {
            nav(safeReturnUrl, { replace: true });
        }
    }, [nav, safeReturnUrl]);

    const onBack = () => {
        if (window.history.length > 1) nav(-1);
        else nav('/start/select-employee-type');
    };

    const onSubmit = async () => {
        setErr(null);
        setSubmitting(true);
        try {
            await apiLogin(email, password); // auth.tsx sẽ set token + setAuthToken
            nav(safeReturnUrl, { replace: true });
        } catch (e: any) {
            const status = e?.response?.status;
            if (status === 401) setErr('Sai tài khoản hoặc mật khẩu. Vui lòng thử lại.');
            else setErr(e?.response?.data?.message || e?.message || 'Đăng nhập thất bại');
        } finally {
            setSubmitting(false);
        }
    };

    const onKeyDown = (ev: React.KeyboardEvent) => {
        if (ev.key === 'Enter' && !submitting && email && password) onSubmit();
    };

    return (
        <Box
            sx={{
                minHeight: '100dvh',
                px: 2,
                pt: 'max(12px, env(safe-area-inset-top))',
                pb: 'max(12px, env(safe-area-inset-bottom))',
                display: 'grid',
                gridTemplateRows: 'auto 1fr',
                background: (t) =>
                    t.palette.mode === 'light'
                        ? `radial-gradient(900px 500px at 10% -10%, rgba(0,169,122,.12), transparent 60%),
               ${t.palette.background.default}`
                        : t.palette.background.default
            }}
        >
            {/* Top bar */}
            <Stack direction="row" justifyContent="center">
                <Box sx={{ width: '100%', maxWidth: MOBILE_MAX_W, display: 'flex', justifyContent: 'flex-start' }}>
                    <Button
                        onClick={onBack}
                        color="inherit"
                        startIcon={<ArrowBackIosNewRoundedIcon fontSize="small" />}
                        sx={{ textTransform: 'none' }}
                    >
                        Quay lại
                    </Button>
                </Box>
            </Stack>

            {/* Body */}
            <Stack spacing={2} sx={{ mx: 'auto', width: '100%', maxWidth: MOBILE_MAX_W }}>
                <Typography variant="h6" fontWeight={800} sx={{ mt: 1.5 }}>
                    Đăng nhập
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Bạn sẽ quay lại: <code>{safeReturnUrl}</code>
                </Typography>
                {err && <Alert severity="error">{err}</Alert>}

                <Paper sx={{ p: 2 }} onKeyDown={onKeyDown}>
                    <Stack spacing={1.5}>
                        <TextField
                            label="Email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            autoComplete="email"
                            inputMode="email"
                        />
                        <TextField
                            label="Mật khẩu"
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            autoComplete="current-password"
                        />
                        <Button
                            variant="contained"
                            onClick={onSubmit}
                            disabled={submitting || !email || !password}
                        >
                            {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
                        </Button>
                    </Stack>
                </Paper>
            </Stack>
        </Box>
    );
}
