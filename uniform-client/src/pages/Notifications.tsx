
import { useReadNotification, useNotifications } from "../api/hooks";
import {
    Paper, Typography, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Chip, Stack, Skeleton
} from "@mui/material";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import { useTranslation } from "react-i18next";

export default function NotificationsPage() {
    const { t } = useTranslation();
    const { data, isLoading } = useNotifications(false);
    const markRead = useReadNotification();

    return (
        <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1.5 }}>{t("notifications")}</Typography>
            {isLoading ? (
                <Stack spacing={1}><Skeleton height={36} /><Skeleton height={36} /></Stack>
            ) : (
                <List>
                    {(data || []).map(n => (
                        <ListItem key={n.notifyId} divider>
                            <ListItemText primary={n.subject} secondary={n.body} />
                            <ListItemSecondaryAction>
                                {n.status !== "Read" ? (
                                    <IconButton edge="end" onClick={() => markRead.mutate(n.notifyId)}>
                                        <MarkEmailReadIcon />
                                    </IconButton>
                                ) : <Chip size="small" label="Read" />}
                            </ListItemSecondaryAction>
                        </ListItem>
                    ))}
                    {(data || []).length === 0 && <Typography color="text.secondary">No notifications</Typography>}
                </List>
            )}
        </Paper>
    );
}
