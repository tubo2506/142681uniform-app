
import { useSearchParams } from 'react-router-dom';
import { useMemo } from 'react';
import type { EmployeeType, RequestType } from '../../types';
import { RequestCode } from '../../types';

function mapToRequestCode(emp: EmployeeType, rt: RequestType): RequestCode | null {
    const k = `${emp}_${rt}` as const;
    const dict: Record<string, RequestCode> = {
        // Worker
        'worker_new': RequestCode.Worker_New,
        'worker_replacement': RequestCode.Worker_Replacement,
        // Office
        'office_new_long': RequestCode.Office_New_LongTerm,
        'office_new_short': RequestCode.Office_New_ShortTerm,
        'office_replacement_long': RequestCode.Office_Replacement_LongTerm,
        // Visitor
        'visitor_new_short': RequestCode.Visitor_New_ShortTerm
    };
    return dict[k] ?? null;
}

export default function RequestCreate() {
    const [sp] = useSearchParams();
    const employeeType = (sp.get('employeeType') as EmployeeType) || 'office';
    const requestType = sp.get('requestType') as RequestType;

    const code = useMemo(() => mapToRequestCode(employeeType, requestType), [employeeType, requestType]);

    // TODO:
    // - Nếu visitor: hiển thị field "Số điện thoại (tuỳ chọn)" -> nếu nhập hợp lệ, lưu hồ sơ nhanh (call BE).
    // - Nếu office/worker: dùng profile sẵn (auto-fill size).
    // - Tùy code mà enable/disable trường.
    return (
        <div style={{ padding: 16 }}>
            <h3>Tạo yêu cầu</h3>
            <p>EmployeeType: <b>{employeeType}</b></p>
            <p>RequestType: <b>{requestType}</b></p>
            <p>Code: <code>{code}</code></p>
        </div>
    );
}
