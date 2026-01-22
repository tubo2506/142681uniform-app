
import theme from './theme/brandTheme';
import './i18n';               // side effect: khởi tạo i18n
import i18n from './i18n';     // chính xác cùng một module như dòng trên
import SplashScreen from './components/SplashScreen';
import AuthGuard from './guards/AuthGuard';
import { isFirstVisit, waitMinDuration } from './utils/boot';
import { CssBaseline, ThemeProvider, Container } from '@mui/material'
//import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { Routes, Route, Navigate } from 'react-router-dom';
import BrandCorner from './layout/BrandCorner';


import SelectEmployeeTypePage from './pages/StartEmployeeTypeSelect';
import SelectRequestTypePage from './pages/StartRequestTypeSelect';
import RequestCreatePage from './pages/RequestCreate';
import AdminDashboardPage from './pages/Home';
import { useState, useEffect } from 'react';

function BootGate({ children }: { children: React.ReactNode }) {
    const [bootDone, setBootDone] = useState(false);

    useEffect(() => {
        let alive = true;

        async function boot() {
            // Thời lượng tối thiểu: lần đầu 1200ms, lần sau 500ms
            const minMs = isFirstVisit() ? 2500 : 2500;

            // Có thể song song chờ các việc nhẹ (i18n init, lấy session, prefetch config)
            const tasks: Promise<any>[] = [];

            // i18n sẵn sàng?
            if (!i18n.isInitialized) {
                tasks.push(
                    new Promise<void>((resolve) => {
                        const onInit = () => resolve();
                        i18n.on('initialized', onInit);
                        setTimeout(() => resolve(), 400); // fallback timeout
                    })
                );
            }

            // TODO: nếu cần, preload cấu hình /api/app-config, kiểm tra token…
            // tasks.push(api.get('/api/app-config'));

            await Promise.all([waitMinDuration(minMs), ...tasks]);
            if (alive) setBootDone(true);
        }

        boot();
        return () => { alive = false; };
    }, []);

    if (!bootDone) return <SplashScreen />;

    return <>{children}</>;
}

export default function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <BootGate>

                <BrandCorner />

                <Container  sx={{ px: 2 }}>
                    <Routes>
                        <Route path="/" element={<Navigate to="/start/select-employee-type" replace />} />
                        <Route path="/start/select-employee-type" element={<SelectEmployeeTypePage />} />
                        <Route path="/start/select-request-type" element={<SelectRequestTypePage />} />
                        <Route
                            path="/requests/new"
                            element={
                                <AuthGuard>
                                    <RequestCreatePage />
                                </AuthGuard>
                            }
                        />
                        <Route path="/home" element={<AdminDashboardPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Container>
            </BootGate>
        </ThemeProvider>
    );
}