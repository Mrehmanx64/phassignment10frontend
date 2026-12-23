import { api } from '@/lib/api/client';
import type { Batch, BatchQuery, Page } from '@/types';
export const BatchService = {
  async getBatches(q: BatchQuery = {}): Promise<Page<Batch>> {
    const params = new URLSearchParams(Object.entries(q).filter(([, v]) => v).map(([k, v]) => [k, String(v)]));
    const r = await api(`/batches?${params}`);
    return { items: r.data, total: r.pagination.total, page: r.pagination.page, totalPages: r.pagination.totalPages };
  },
  async getBatchById(id: string): Promise<Batch> { return (await api(`/batches/${id}`)).data; },
};
