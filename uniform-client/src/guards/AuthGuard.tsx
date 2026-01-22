
// uniform-client/src/guards/AuthGuard.tsx
import React, { PropsWithChildren } from 'react';
import { Navigate, useLocation, useSearchParams } from 'react-router-dom';

/** Tạm thời check auth dựa trên localStorage token */
function isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token'); // bạn có thể đổi key theo app
}

/** Lấy employeeType từ query (?employeeType=office|worker|visitor) */
function useEmployeeType(): 'office' | 'worker' | 'visitor' | undefined {
    const [params] = useSearchParams();
    const v = params.get('employeeType');
    if (v === 'office' || v === 'worker' || v === 'visitor') return v;
    return undefined;
}

/**
 * Guard:
 * - visitor: cho vào luôn, không cần login
 * - office/worker: nếu chưa login → điều hướng trang login (kèm returnUrl)
 */
export default function AuthGuard({ children }: PropsWithChildren) {
    const location = useLocation();
    const employeeType = useEmployeeType();

    // Không có employeeType trong query → vẫn cho qua (tuỳ ý bạn, hoặc có thể chặn)
    if (employeeType === 'visitor') {
        return <>{children}</>;
    }

    if (!isAuthenticated()) {
        const returnUrl = location.pathname + location.search;
        return <Navigate to={`/auth/login?returnUrl=${encodeURIComponent(returnUrl)}`} replace />;
    }

    return <>{children}</>;
}
