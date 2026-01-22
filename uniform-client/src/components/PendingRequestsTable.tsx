
import { Table, TableHead, TableRow, TableCell, TableBody, CircularProgress, Box } from '@mui/material';
import type { RequestRow } from '../types';

export default function PendingRequestsTable({ rows, loading }: {
    rows: RequestRow[]; loading?: boolean;
}) {
    if (loading) {
        return <Box py={3} display="flex" justifyContent="center"><CircularProgress size={20} /></Box>;
    }
    return (
        <Table size="small">
            <TableHead>
                <TableRow>
                    <TableCell>Mã</TableCell>
                    <TableCell>Người yêu cầu</TableCell>
                    <TableCell>Loại</TableCell>
                    <TableCell>Trạng thái</TableCell>
                    <TableCell>Ngày tạo</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {rows.map(r => (
                    <TableRow key={r.id} hover>
                        <TableCell>{r.id}</TableCell>
                        <TableCell>{r.user}</TableCell>
                        <TableCell>{r.type}</TableCell>
                        <TableCell>{r.status}</TableCell>
                        <TableCell>{r.createdAt}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
