export type Category = 'Fruit' | 'Vegetable' | 'Rice & Grain' | 'Fish' | 'Honey & Dairy' | 'Spice';
export type BatchStatus = 'open' | 'dispatched' | 'delivered' | 'cancelled';
export interface Batch { id: string; title: string; cropName: string; category: Category; district: string; farmName: string; image: string; description: string; harvestDate: string; totalKg: number; availableKg: number; pricePerKg: number; minOrderKg: number; deliveryCharge: number; status: BatchStatus; createdAt: string; operatorName?: string; cropId?: string }
export interface BatchQuery { search?: string; category?: string; district?: string; sort?: string; page?: number; limit?: number; available?: boolean }
export interface Page<T> { items: T[]; total: number; page: number; totalPages: number }
export interface Order { _id: string; batchId: string; batchTitle: string; image: string; harvestDate: string; farmName: string; quantityKg: number; totalAmount: number; status: string; paymentStatus: string; tranId: string; createdAt: string; deliveryAddress: string; deliveryDistrict: string; buyerPhone: string }
export interface Payment { _id: string; tranId: string; amount: number; status: string; createdAt: string; cardType?: string; cropName: string; batchId?: { title: string } }
