
import { Stack, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function QuickActions() {
    const nav = useNavigate();
    return (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            <Button variant="contained" onClick={() => nav('/start/select-employee-type')}>
                Tạo yêu cầu
            </Button>
            <Button variant="outlined" onClick={() => nav('/home?tab=pending')}>
                Yêu cầu đang chờ
            </Button>
            <Button variant="outlined" onClick={() => nav('/home?tab=history')}>
                Lịch sử
            </Button>
        </Stack>
    );
}
