
import React from "react";
import { Box } from "@mui/material";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <Box
            component="main"
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                // Tuỳ chọn background nhẹ nhàng cho màn hình welcome
                bgcolor: (t) => t.palette.mode === "light" ? "#f7f9fc" : "background.default",
            }}
        >
            {/* Không AppBar/Drawer, chỉ render nội dung trang */}
            <Box sx={{ flex: 1, p: { xs: 2, sm: 3 } }}>{children}</Box>
        </Box>
    );
}
``
