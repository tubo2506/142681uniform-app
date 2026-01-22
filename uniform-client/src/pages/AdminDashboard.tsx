
import { Grid, Card, CardContent, Typography } from '@mui/material';
import PageHeader from '../components/PageHeader';
import KPIStat from '../components/KPIStat';
import PendingRequestsTable from '../components/PendingRequestsTable';
import StockLowCard from '../components/StockLowCard';
import { useDashboardSummary, usePendingRequests, useStockLow } from '../api/hooks';

export default function AdminDashboard() {
    const { data: summary, loading: loadingSummary } = useDashboardSummary();
    const { rows, loading: loadingPending } = usePendingRequests(10);
    const { items, loading: loadingStock } = useStockLow(10);

    return (
        <>
            <PageHeader title="Admin Dashboard" subtitle="Tổng quan đồng phục" />
            <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={4}>
                    <KPIStat label="Tổng đăng ký" value={summary?.totalRegistered ?? (loadingSummary ? '…' : 0)} />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <KPIStat label="Pending" value={summary?.pending ?? (loadingSummary ? '…' : 0)} color="warning" />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <KPIStat label="Tồn kho còn lại" value={summary?.stockRemaining ?? (loadingSummary ? '…' : 0)} color="success" />
                </Grid>
            </Grid>

            <Grid container spacing={2}>
                <Grid item xs={12} md={8}>
                    <Card>
                        <CardContent>
                            <Typography variant="subtitle1" gutterBottom>Requests chờ duyệt</Typography>
                            <PendingRequestsTable rows={rows} loading={loadingPending} />
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <StockLowCard items={items} loading={loadingStock} />
                </Grid>
            </Grid>
        </>
    );
}
