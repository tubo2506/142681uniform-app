
import { Card, CardContent, Typography, List, ListItem, ListItemText, CircularProgress, Box } from '@mui/material';
import type { StockLowItem } from '../types';

export default function StockLowCard({ items, loading }: {
    items: StockLowItem[]; loading?: boolean;
}) {
    return (
        <Card>
            <CardContent>
                <Typography variant="subtitle1" gutterBottom>Tồn kho thấp</Typography>
                {loading ? (
                    <Box py={2} display="flex" justifyContent="center"><CircularProgress size={20} /></Box>
                ) : (
                    <List dense>
                        {items.map((x, idx) => (
                            <ListItem key={idx} disableGutters>
                                <ListItemText primary={x.item} secondary={`Còn lại: ${x.remaining}`} />
                            </ListItem>
                        ))}
                    </List>
                )}
            </CardContent>
        </Card>
    );
}
