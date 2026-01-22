
import { ReactNode } from 'react';
import { Stack, Typography } from '@mui/material';

export default function PageHeader({
    title, subtitle, right
}: { title: string; subtitle?: string; right?: ReactNode }) {
    return (
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
            <Stack>
                <Typography variant="h5">{title}</Typography>
                {subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}
            </Stack>
            {right}
        </Stack>
    );
}
