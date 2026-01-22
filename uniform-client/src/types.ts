//export type RequestType = 'NewEmployee' | 'OfficeEmployee' | 'Visitor' | 'ChangeRequest';
export type RequestState = 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Fulfilled' | 'Closed';

export type EmployeeType = 'office' | 'worker' | 'visitor';

export type RequestType =
    | 'new'
    | 'replacement'
    | 'new_long'
    | 'new_short'
    | 'replacement_long';



export interface ClothingItem { itemId: number; code: string; name: string; category: string; isActive: boolean; }
export interface SizeSet { sizeId: number; itemId: number; sizeLabel: string; notes?: string; }

export interface RequestItemCreateDto { itemId: number; sizeId?: number | null; qtyRequested: number; }
export interface RequestCreateDto { requestType: RequestType; dept?: string | null; reason?: string | null; items: RequestItemCreateDto[]; neededDate?: string | null; }

export interface RequestVm {
  requestId: number; requestNo: string; requestType: RequestType; currentState: RequestState; dept?: string; reason?: string;
  createdAt: string; submittedAt?: string; closedAt?: string; items: { requestItemId: number; itemId: number; sizeId?: number; qtyRequested: number; qtyApproved?: number; qtyIssued?: number; }[];
}


export interface DashboardSummary {
    totalRegistered: number;
    pending: number;
    stockRemaining: number;
}


export interface RequestRow {
    id: string;
    user: string;
    type: 'Cấp mới' | 'Thay thế';
    status: 'Pending' | 'Approved' | 'Rejected';
    createdAt: string; // ISO
}

  export interface RequestDetail {
    id: string;
    user: string;
    type: 'Cấp mới' | 'Thay thế';
    status: 'Pending' | 'Approved' | 'Rejected';
    createdAt: string; // ISO
    items: { itemId: number; itemName: string; sizeId?: number; sizeLabel?: string; qtyRequested: number; qtyApproved?: number; qtyIssued?: number; }[];
    reason?: string;
    dept?: string;
  }

export interface StockLowItem {
    item: string;
    remaining: number;
}

export enum RequestCode {
    Worker_New = 1,
    Worker_Replacement = 2,
    Office_New_LongTerm = 3,
    Office_New_ShortTerm = 4,
    Office_Replacement_LongTerm = 5,
    Visitor_New_ShortTerm = 6
}
