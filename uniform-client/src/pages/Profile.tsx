
import { useForm } from "react-hook-form";
import { useProfile, useUpdateProfile, UpdateProfileDto } from "../api/hooks";
import { Box, Paper, Stack, TextField, Typography, Button, Alert } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function ProfilePage() {
    const { t } = useTranslation();
    const { data, isLoading, isError } = useProfile();
    const update = useUpdateProfile();
    const { register, handleSubmit, reset } = useForm<UpdateProfileDto>({
        values: {
            fullName: data?.fullName || "",
            department: data?.department || "",
            shirtSize: data?.shirtSize || "",
            pantSize: data?.pantSize || "",
            shoeSize: data?.shoeSize || ""
        }
    });

    if (isLoading) return <Typography>Loading...</Typography>;
    if (isError || !data) return <Alert severity="error">Error loading profile</Alert>;

    const onSubmit = handleSubmit(async (payload) => {
        await update.mutateAsync(payload);
        reset(payload);
    });

    return (
        <Paper sx={{ p: 3, maxWidth: 640 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>{t("profile")}</Typography>
            <form onSubmit={onSubmit}>
                <Stack spacing={2}>
                    <TextField label={t("fullName")} {...register("fullName")} />
                    <TextField label={t("department")} {...register("department")} />
                    <Typography variant="subtitle1">{t("sizes")}</Typography>
                    <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                        <TextField label={t("shirtSize")} {...register("shirtSize")} />
                        <TextField label={t("pantSize")}  {...register("pantSize")} />
                        <TextField label={t("shoeSize")}  {...register("shoeSize")} />
                    </Stack>
                    <Box>
                        <Button type="submit" variant="contained" disabled={update.isPending}>
                            {t("save")}
                        </Button>
                    </Box>
                </Stack>
            </form>
        </Paper>
    );
}
