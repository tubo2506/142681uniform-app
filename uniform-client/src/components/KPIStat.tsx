
import { Card, CardContent, Stack, Typography } from '@mui/material';

export default function KPIStat({ label, value, color = 'primary' }: {
    label: string; value: number | string; color?: 'primary' | 'warning' | 'success';
}) {
    return (
        <Card>
            <CardContent>
                <Stack spacing={0.5}>
                    <Typography variant="overline" color="text.secondary">{label}</Typography>
                    <Typography variant="h5" color={`${color}.main`}>{value}</Typography>
                </Stack>
            </CardContent>
        </Card>
    );
}
