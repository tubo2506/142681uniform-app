import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
//import api from './client';

import { useEffect, useState } from 'react';
import client from './client';
import type { DashboardSummary, RequestRow, StockLowItem, ClothingItem, SizeSet, RequestCreateDto, RequestVm, RequestState, RequestType } from '../types';


export function useDashboardSummary() {
    const [data, setData] = useState<DashboardSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const res = await client.get<DashboardSummary>('/dashboard/summary');
                if (mounted) setData(res.data);
            } catch (e) {
                setError(e);
            } finally {
                setLoading(false);
            }
        })();
        return () => { mounted = false; };
    }, []);

    return { data, loading, error };
}

export function usePendingRequests(top = 10) {
    const [rows, setRows] = useState<RequestRow[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const res = await client.get<RequestRow[]>(`/requests?status=pending&top=${top}`);
                if (mounted) setRows(res.data);
            } catch {
                // fallback mock (có thể bỏ sau)
                if (mounted) {
                    setRows([
                        { id: 'REQ-001', user: 'Nguyễn A', type: 'Cấp mới', status: 'Pending', createdAt: '2026-01-15' },
                        { id: 'REQ-002', user: 'Trần B', type: 'Thay thế', status: 'Pending', createdAt: '2026-01-16' }
                    ]);
                }
            } finally {
                setLoading(false);
            }
        })();
        return () => { mounted = false; };
    }, [top]);

    return { rows, loading };
}

export function useStockLow(threshold = 10) {
    const [items, setItems] = useState<StockLowItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const res = await client.get<StockLowItem[]>(`/stock/low?threshold=${threshold}`);
                if (mounted) setItems(res.data);
            } catch {
                if (mounted) setItems([
                    { item: 'Áo Polo - M', remaining: 8 },
                    { item: 'Quần Kaki - L', remaining: 5 }
                ]);
            } finally {
                setLoading(false);
            }
        })();
        return () => { mounted = false; };
    }, [threshold]);

    return { items, loading };
}


export const useCatalogItems = () => useQuery({
  queryKey: ['catalog','items'],
  queryFn: async (): Promise<ClothingItem[]> => {
      const res = await client.get('/catalog/items');
    return res.data;
  }
});

export const useItemSizes = (itemId?: number) => useQuery({
  enabled: !!itemId,
  queryKey: ['catalog','items', itemId, 'sizes'],
  queryFn: async (): Promise<SizeSet[]> => {
      const res = await client.get(`/catalog/items/${itemId}/sizes`);
    return res.data;
  }
});

export const useCreateRequest = () => useMutation({
  mutationFn: async (payload: RequestCreateDto) => {
        const res = await client.post('/requests', payload);
    return res.data as { requestId: number; requestNo: string };
  }
});

export const useRequests = (state?: RequestState, type?: RequestType) => useQuery({
  queryKey: ['requests', state, type],
  queryFn: async (): Promise<RequestVm[]> => {
    const params: any = {};
    if (state) params.state = state;
    if (type) params.type = type;
      const res = await client.get('/requests', { params });
    return res.data;
  }
});

export const useSubmitRequest = () => useMutation({
    mutationFn: async (id: number) => (await client.put(`/requests/${id}/submit`)).data
});

export const useApproveRequest = () => useMutation({
    mutationFn: async (id: number) => (await client.put(`/requests/${id}/approve`)).data
});

export const useRejectRequest = () => useMutation({
    mutationFn: async (id: number) => (await client.put(`/requests/${id}/reject`)).data
});

export const useFulfillRequest = () => useMutation({
    mutationFn: async (id: number) => (await client.put(`/requests/${id}/fulfill`)).data
});


export interface ProfileVm {
    id: string; email?: string; fullName?: string; department?: string;
    shirtSize?: string; pantSize?: string; shoeSize?: string;
}
export interface UpdateProfileDto {
    fullName?: string; department?: string; shirtSize?: string; pantSize?: string; shoeSize?: string;
}



// ✅ Thay thế useProfile hiện tại
export const useProfile = (enabled: boolean = true) => useQuery({
    enabled,
    queryKey: ["profile", "me"],
    queryFn: async (): Promise<ProfileVm> => (await client.get("/users/me")).data
});


export const useUpdateProfile = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (payload: UpdateProfileDto) => (await client.put("/users/me", payload)).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["profile", "me"] })
    });
};

// 👇 Thông báo
export interface NotificationVm {
    notifyId: number; to: string; subject: string; body: string;
    status: string; sentAt?: string; refRequestId?: number;
}

export const useNotifications = (unreadOnly = true) => useQuery({
    queryKey: ["notifications", unreadOnly],
    queryFn: async (): Promise<NotificationVm[]> => (await client.get("/notifications", { params: { unreadOnly } })).data,
    refetchInterval: 15000 // refetch mỗi 15s
});

export const useReadNotification = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (id: number) => (await client.put(`/notifications/${id}/read`)).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] })
    });
};


export interface VisitorUpsertDto { phone: string; name?: string; company?: string; }
export interface VisitorUpsertVm { id: number; phone: string; }

export const useUpsertVisitor = () => useMutation({
    mutationFn: async (payload: VisitorUpsertDto): Promise<VisitorUpsertVm> =>
        (await client.post('/visitors/upsert', payload)).data
});
