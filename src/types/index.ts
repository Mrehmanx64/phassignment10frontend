export type Category = 'Fruit' | 'Vegetable' | 'Rice & Grain' | 'Fish' | 'Honey & Dairy' | 'Spice';
export type BatchStatus = 'open' | 'dispatched' | 'delivered' | 'cancelled';
export interface Batch { id: string; title: string; cropName: string; category: Category; district: string; farmName: string; image: string; description: string; harvestDate: string; totalKg: number; availableKg: number; pricePerKg: number; minOrderKg: number; deliveryCharge: number; status: BatchStatus; createdAt: string; operatorName?: string; cropId?: string; images?: string[] }
export interface BatchQuery { search?: string; category?: string; district?: string; sort?: string; page?: number; limit?: number; available?: boolean }
export interface Page<T> { items: T[]; total: number; page: number; totalPages: number }
export interface Order { _id: string; quantityKg: number; totalPrice: number; status: string; paymentStatus: string; createdAt: string; deliveryAddress: string; deliveryDistrict: string; phone: string; batchId?: { _id: string; title: string; images: string[]; harvestDate: string; operatorId?: { farmName?: string } } }
export interface Payment { _id: string; transactionId: string; amount: number; status: string; createdAt: string; gatewayResponse?: { card_type?: string }; orderId?: { batchId?: { title: string } } }
