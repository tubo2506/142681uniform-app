
import { useMemo, useState, useEffect } from 'react';
import {
    Alert, Box, Button, Grid, MenuItem, Paper, Stack, TextField, Typography
} from '@mui/material';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import { useCatalogItems, useCreateRequest, useItemSizes } from '../api/hooks';
import type { RequestCreateDto, RequestItemCreateDto, RequestType as BERequestType } from '../types';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import client from '../api/client';

type EmployeeType = 'office' | 'worker' | 'visitor' | 'guest';
type UiRequestType =
    | 'new'
    | 'replacement'
    | 'new_long'
    | 'new_short'
    | 'replacement_long'
    | 'replace'; // alias legacy

const MOBILE_MAX_W = 420;

// Dùng storage key "token" theo auth.tsx / bootstrapAuth
function isAuthenticated() {
    return !!localStorage.getItem('token');
}

/**
 * Map UI requestType (query) -> BE RequestType (enum/string của backend)
 * Giữ tương thích với file RequestCreate.tsx cũ:
 *  - replacement* -> 'ChangeRequest'
 *  - visitor -> 'Visitor'
 *  - office/worker -> 'OfficeEmployee' (TODO: đổi 'WorkerEmployee' khi BE hỗ trợ)
 *  - fallback -> 'NewEmployee'
 */
function mapUiToBERequestType(
    emp: EmployeeType | null,
    ui: UiRequestType | null,
    legacy?: BERequestType | null
): BERequestType {
    if (ui === 'replacement' || ui === 'replace' || ui === 'replacement_long') {
        return 'ChangeRequest' as BERequestType;
    }
    if (ui === 'new_short' && emp === 'visitor') {
        return 'Visitor' as BERequestType;
    }
    if (ui === 'new' || ui === 'new_long' || ui === 'new_short') {
        if (emp === 'office') return 'OfficeEmployee' as BERequestType;
        if (emp === 'worker') return 'OfficeEmployee' as BERequestType; // TODO: 'WorkerEmployee' khi BE sẵn sàng
        if (emp === 'visitor') return 'Visitor' as BERequestType;
    }
    if (legacy) return legacy;   // fallback legacy type (nếu có tham số ?type=...)
    return 'NewEmployee' as BERequestType;
}

export default function RequestCreatePage() {
    const [sp] = useSearchParams();
    const nav = useNavigate();
    const loc = useLocation();

    // --- Parse query (new + legacy) ---
    const employeeType = (sp.get('employeeType') as EmployeeType) || null; // 'office' | 'worker' | 'visitor'
    const uiRequestType = (sp.get('requestType') as UiRequestType) || null;
    const legacyType = sp.get('type') as BERequestType | null;

    // --- Guard đăng nhập cho Office/Worker (visitor được phép bỏ qua) ---
    useEffect(() => {
        const requiresAuth = employeeType === 'office' || employeeType === 'worker';
        if (requiresAuth && !isAuthenticated()) {
            const returnUrl = encodeURIComponent(loc.pathname + loc.search);
            nav(`/login?returnUrl=${returnUrl}`, { replace: true });
        }
    }, [employeeType, loc.pathname, loc.search, nav]);

    // --- Map UI → BE ---
    const beType: BERequestType = useMemo(
        () => mapUiToBERequestType(employeeType, uiRequestType, legacyType),
        [employeeType, uiRequestType, legacyType]
    );

    // --- Data sources ---
    const { data: items } = useCatalogItems();
    const [itemId, setItemId] = useState<number | ''>('');
    const sizes = useItemSizes(typeof itemId === 'number' ? itemId : undefined);

    // --- Form states ---
    const [sizeId, setSizeId] = useState<number | ''>('');
    const [qty, setQty] = useState<number>(1);
    const [dept, setDept] = useState<string>('PROD-1');
    const [reason, setReason] = useState<string>(
        uiRequestType === 'replacement' || uiRequestType === 'replace' || uiRequestType === 'replacement_long'
            ? 'Thay thế/Đổi size'
            : 'Cấp phát ban đầu'
    );
    const [neededDate, setNeededDate] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    // --- Visitor phone (optional) ---
    const [phone, setPhone] = useState<string>(() => localStorage.getItem('visitorPhone') || '');
    const [phoneError, setPhoneError] = useState<string>('');

    const createReq = useCreateRequest();

    const lineItems: RequestItemCreateDto[] = useMemo(() => {
        if (typeof itemId === 'number' && qty > 0) {
            return [{ itemId, sizeId: typeof sizeId === 'number' ? sizeId : null, qtyRequested: qty }];
        }
        return [];
    }, [itemId, sizeId, qty]);

    const validatePhone = (v: string) => {
        if (!v) return ''; // optional
        const ok = /^0\d{9,10}$/.test(v);
        return ok ? '' : 'Số điện thoại không hợp lệ';
    };

    const onSubmit = async () => {
        try {
            setError(null);

            if (!employeeType || !uiRequestType) {
                throw new Error('Thiếu tham số URL. Vui lòng chọn lại từ Bước 1.');
            }
            if (lineItems.length === 0) {
                throw new Error('Chọn ít nhất 1 dòng đồng phục');
            }

            // Lưu hồ sơ Visitor theo SĐT (nếu có)
            if (employeeType === 'visitor') {
                const err = validatePhone(phone);
                setPhoneError(err);
                if (err) return;
                if (phone) {
                    await client.post('/visitors/upsert', { phone });
                    localStorage.setItem('visitorPhone', phone);
                }
            }

            const payload: RequestCreateDto = {
                requestType: beType,
                dept,
                reason,
                items: lineItems,
                neededDate: neededDate || null
            };

            const res = await createReq.mutateAsync(payload);
            alert(`Đã tạo yêu cầu ${res.requestNo}`);
            nav('/requests');
        } catch (e: any) {
            setError(e.message ?? 'Lỗi tạo yêu cầu');
        }
    };

    // Subtitle hiển thị theo ngữ cảnh
    const subtitle = useMemo(() => {
        if (employeeType && uiRequestType) {
            const empLabel =
                employeeType === 'office' ? 'Nhân viên văn phòng' :
                    employeeType === 'worker' ? 'Công nhân sản xuất' : 'Khách';
            const reqMap: Record<UiRequestType, string> = {
                new: 'Cấp mới',
                replacement: 'Thay thế',
                new_long: 'Cấp mới (Dài hạn)',
                new_short: 'Cấp mới (Ngắn hạn)',
                replacement_long: 'Thay thế (Dài hạn)',
                replace: 'Thay thế'
            };
            return `${empLabel} · ${reqMap[uiRequestType]}`;
        }
        return `Kiểu (legacy): ${legacyType ?? '-'}`;
    }, [employeeType, uiRequestType, legacyType]);

    return (
        <Box
            sx={{
                minHeight: '100dvh',
                px: 2,
                pt: 'max(12px, env(safe-area-inset-top))',
                pb: 'max(12px, env(safe-area-inset-bottom))',
                overflowX: 'hidden',
                background: (t) =>
                    t.palette.mode === 'light'
                        ? `radial-gradient(900px 500px at 10% -10%, rgba(0,169,122,.08), transparent 60%),
               ${t.palette.background.default}`
                        : t.palette.background.default
            }}
        >
            {/* Top bar: Back trong mobile container */}
            <Stack direction="row" justifyContent="center">
                <Box sx={{ width: '100%', maxWidth: MOBILE_MAX_W, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Button
                        onClick={() => nav(-1)}
                        color="inherit"
                        startIcon={<ArrowBackIosNewRoundedIcon fontSize="small" />}
                        sx={{ textTransform: 'none' }}
                    >
                        Quay lại
                    </Button>
                    <Box /> {/* placeholder để cân giữa nếu sau này cần thêm nút bên phải */}
                </Box>
            </Stack>

            {/* Nội dung trong mobile container */}
            <Stack spacing={3} sx={{ mx: 'auto', width: '100%', maxWidth: MOBILE_MAX_W }}>
                <Typography variant="h6" fontWeight={800} sx={{ mt: 1.5 }}>
                    Tạo yêu cầu
                </Typography>
                <Typography variant="body2" color="text.secondary">{subtitle}</Typography>
                {error && <Alert severity="error">{error}</Alert>}

                <Paper sx={{ p: 2 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label="Phòng/Bộ phận"
                                value={dept}
                                onChange={e => setDept(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label="Ngày cần"
                                type="date"
                                InputLabelProps={{ shrink: true }}
                                value={neededDate}
                                onChange={e => setNeededDate(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label="Lý do"
                                value={reason}
                                onChange={e => setReason(e.target.value)}
                            />
                        </Grid>
                    </Grid>
                </Paper>

                {/* Visitor info (optional) */}
                {employeeType === 'visitor' && (
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                            Thông tin khách (tuỳ chọn)
                        </Typography>
                        <Stack spacing={1.25}>
                            <TextField
                                label="Số điện thoại"
                                value={phone}
                                onChange={(e) => { setPhone(e.target.value); if (phoneError) setPhoneError(''); }}
                                error={!!phoneError}
                                helperText={phoneError || 'Nhập để lưu hồ sơ cho lần sau (không bắt buộc)'}
                                inputMode="tel"
                                placeholder="0xxxxxxxxx"
                            />
                        </Stack>
                    </Paper>
                )}

                <Paper sx={{ p: 2 }}>
                    <Typography variant="subtitle1" gutterBottom>Thêm dòng cấp phát</Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <TextField
                                select
                                fullWidth
                                label="Mặt hàng"
                                value={itemId}
                                onChange={e => {
                                    const v = e.target.value === '' ? '' : Number(e.target.value);
                                    setItemId(v);
                                    setSizeId('' as any);
                                }}
                            >
                                <MenuItem value="">-- chọn --</MenuItem>
                                {(items ?? []).map(i => (
                                    <MenuItem key={i.itemId} value={i.itemId}>{i.code} - {i.name}</MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        <Grid item xs={6} md={3}>
                            <TextField
                                select
                                fullWidth
                                label="Size"
                                value={sizeId}
                                onChange={e => setSizeId(e.target.value === '' ? '' : Number(e.target.value))}
                                disabled={typeof itemId !== 'number'}
                            >
                                <MenuItem value="">-- không size --</MenuItem>
                                {(sizes.data ?? []).map(s => (
                                    <MenuItem key={s.sizeId} value={s.sizeId}>{s.sizeLabel}</MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        <Grid item xs={6} md={3}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Số lượng"
                                value={qty}
                                onChange={e => setQty(Number(e.target.value))}
                                inputProps={{ min: 1 }}
                            />
                        </Grid>
                    </Grid>
                </Paper>

                <Box>
                    <Button variant="outlined" onClick={() => nav(-1)} sx={{ mr: 1 }}>
                        Quay lại
                    </Button>
                    <Button variant="contained" onClick={onSubmit} disabled={createReq.isPending}>
                        Gửi yêu cầu
                    </Button>
                </Box>
            </Stack>
        </Box>
    );
}
