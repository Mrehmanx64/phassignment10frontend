import { batches } from '@/mocks/batches';
import type { Batch, BatchQuery, Page } from '@/types';
const wait = () => new Promise((r) => setTimeout(r, 400));
export const BatchService = {
  async getBatches(q: BatchQuery = {}): Promise<Page<Batch>> {
    await wait();
    const term = q.search?.toLowerCase() ?? '';
    const found = batches.filter((b) => b.status === 'open' && (!q.available || b.availableKg > 0)
      && (!term || `${b.title} ${b.cropName}`.toLowerCase().includes(term))
      && (!q.category || b.category === q.category) && (!q.district || b.district === q.district));
    found.sort((a, b) => q.sort === 'price-asc' ? a.pricePerKg - b.pricePerKg : q.sort === 'price-desc' ? b.pricePerKg - a.pricePerKg
      : q.sort === 'harvest' ? a.harvestDate.localeCompare(b.harvestDate) : b.createdAt.localeCompare(a.createdAt));
    const limit = q.limit ?? 9, totalPages = Math.max(1, Math.ceil(found.length / limit));
    const page = Math.min(totalPages, Math.max(1, q.page || 1));
    return { items: found.slice((page - 1) * limit, page * limit), total: found.length, page, totalPages };
  },
  async getBatchById(id: string) { await wait(); return batches.find((b) => b.id === id) ?? null; },
};
