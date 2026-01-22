
import {
    Box,
    Grid,
    Stack,
    Typography,
    Card,
    CardActionArea,
    CardContent,
    Chip,
    useTheme,
    useMediaQuery,
    Skeleton,
    Button,
    Divider,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Paper,
    Alert
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import WorkIcon from "@mui/icons-material/Work";
import BadgeIcon from "@mui/icons-material/Badge";
import ChangeCircleIcon from "@mui/icons-material/ChangeCircle";
import ListAltIcon from "@mui/icons-material/ListAlt";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import HourglassTopIcon from "@mui/icons-material/HourglassTop";
import { useNavigate } from "react-router-dom";
import { useRequests } from "../api/hooks";
import type { RequestState, RequestType } from "../types";
import { useTranslation } from "react-i18next";
import LanguageMenu from "../components/LanguageMenu";

// Mapping màu cho trạng thái
const STATE_COLORS: Record<
    RequestState,
    "default" | "primary" | "success" | "warning" | "error" | "info"
> = {
    Draft: "default",
    Submitted: "info",
    Approved: "success",
    Rejected: "error",
    Fulfilled: "primary",
    Closed: "default"
};

export default function HomePage() {
    const nav = useNavigate();
    const theme = useTheme();
    const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
    const { t } = useTranslation();

    // ✅ changed: đặt tên rõ ràng để không “đè” data
    const {
        data: requestsData,
        isLoading,
        error
    } = useRequests(undefined, undefined);

    // ✅ changed: ép dữ liệu về mảng an toàn
    const requests = Array.isArray(requestsData)
        ? requestsData
        : Array.isArray((requestsData as any)?.items)
            ? (requestsData as any).items
            : [];

    // ✅ changed: dùng requests (đã ép kiểu) thay cho data
    const counts = (state: RequestState) =>
        requests.filter((r: any) => r?.currentState === state).length;

    const recent = requests.slice(0, 5);

    const goCreate = (type: RequestType) => nav(`/requests/new?type=${type}`);

    // Tiles sinh từ i18n (tự re-render khi đổi ngôn ngữ)

    const TILES: { title: string; type: RequestType; icon: JSX.Element; desc: string }[] = [
        { title: t("home.tiles.new.title"), type: "NewEmployee" as unknown as RequestType, icon: <PersonAddIcon />, desc: t("home.tiles.new.desc") },
        { title: t("home.tiles.office.title"), type: "OfficeEmployee" as unknown as RequestType, icon: <WorkIcon />, desc: t("home.tiles.office.desc") },
        { title: t("home.tiles.visitor.title"), type: "Visitor" as unknown as RequestType, icon: <BadgeIcon />, desc: t("home.tiles.visitor.desc") },
        { title: t("home.tiles.change.title"), type: "ChangeRequest" as unknown as RequestType, icon: <ChangeCircleIcon />, desc: t("home.tiles.change.desc") }
    ];


    return (
        <Stack spacing={3} sx={{ pb: 4 }}>
            {/* Language switch ở góc phải */}
            <Stack direction="row" justifyContent="flex-end">
                <LanguageMenu />
            </Stack>

            {/* HERO */}
            <Box
                sx={{
                    p: { xs: 2.5, md: 4 },
                    borderRadius: 3,
                    color: "white",
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 60%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    minHeight: { xs: 120, md: 160 }
                }}
                role="region"
                aria-label="Giới thiệu ứng dụng"
            >
                <Stack spacing={1}>
                    <Typography variant={isMdUp ? "h4" : "h5"} fontWeight={700}>
                        {t("home.hero.title")}
                    </Typography>
                </Stack>
                {isMdUp && <ListAltIcon sx={{ fontSize: 64, opacity: 0.8 }} />}
            </Box>

            {/* QUICK ACTIONS */}
            <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="h6">{t("home.quick.title")}</Typography>
                <Button variant="outlined" size="small" onClick={() => goCreate("new")}>
                    {t("home.actions.create")}
                </Button>
            </Stack>

            {/* TILES */}
            <Grid container spacing={2}>
                {TILES.map((tile) => (
                    <Grid key={tile.title} item xs={12} sm={6} md={3}>
                        <Card elevation={2} sx={{ height: "100%" }}>
                            <CardActionArea
                                onClick={() => goCreate(tile.type)}
                                aria-label={`Tạo ${tile.title}`}
                            >
                                <CardContent sx={{ p: 2.5, display: "flex", gap: 1.5 }}>
                                    <Box
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: 2,
                                            display: "grid",
                                            placeItems: "center",
                                            bgcolor: "action.hover",
                                            color: "text.primary",
                                            flexShrink: 0
                                        }}
                                    >
                                        {tile.icon}
                                    </Box>
                                    <Box>
                                        <Typography variant="subtitle1" fontWeight={700}>
                                            {tile.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {tile.desc}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* STATS */}
            <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                    <StatCard
                        title={t("home.stats.draft")}
                        value={isLoading ? undefined : counts("Draft")}
                        icon={<HourglassTopIcon color="disabled" />}
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <StatCard
                        title={t("home.stats.pending")}
                        value={isLoading ? undefined : counts("Submitted")}
                        icon={<ListAltIcon color="primary" />}
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <StatCard
                        title={t("home.stats.approved")}
                        value={isLoading ? undefined : counts("Approved")}
                        icon={<DoneAllIcon color="success" />}
                    />
                </Grid>
            </Grid>

            {/* RECENT REQUESTS */}
            <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5 }}>
                    {t("home.recent.title")}
                </Typography>
                <Divider sx={{ mb: 1.5 }} />

                {/* ✅ changed: nếu có lỗi API, show cảnh báo thân thiện */}
                {error ? (
                    <Alert severity="error">
                        Không tải được danh sách yêu cầu. Vui lòng thử lại sau.
                    </Alert>
                ) : isLoading ? (
                    <Stack spacing={1.2}>
                        <Skeleton height={32} />
                        <Skeleton height={32} />
                        <Skeleton height={32} />
                    </Stack>
                ) : (
                    <List dense>
                        {recent.map((r: any) => (
                            <ListItem
                                key={r.requestId}
                                secondaryAction={
                                    <Chip
                                        size="small"
                                        label={r.currentState}
                                        color={STATE_COLORS[r.currentState as RequestState]}
                                    />
                                }
                                sx={{ px: 0 }}
                            >
                                <ListItemIcon sx={{ minWidth: 36 }}>
                                    <ListAltIcon color="action" />
                                </ListItemIcon>
                                <ListItemText
                                    primary={`${r.requestNo} — ${r.requestType}`}
                                    secondary={r.dept ?? "-"}
                                />
                            </ListItem>
                        ))}
                        {recent.length === 0 && (
                            <Typography variant="body2" color="text.secondary">
                                {t("home.recent.empty", { defaultValue: "Chưa có yêu cầu nào." })}
                            </Typography>
                        )}
                    </List>
                )}
            </Paper>
        </Stack>
    );
}

function StatCard({
    title,
    value,
    icon
}: {
    title: string;
    value?: number;
    icon: JSX.Element;
}) {
    return (
        <Card variant="outlined" sx={{ p: 2 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                    sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                        bgcolor: "action.hover"
                    }}
                >
                    {icon}
                </Box>
                <Box>
                    <Typography variant="body2" color="text.secondary">
                        {title}
                    </Typography>
                    {value === undefined ? (
                        <Skeleton width={50} />
                    ) : (
                        <Typography variant="h5" fontWeight={700}>
                            {value}
                        </Typography>
                    )}
                </Box>
            </Stack>
        </Card>
    );
}
