import type { Batch, BatchStatus, Category } from '@/types';
type Row = [string, string, Category, string, string, string, number, number, number, BatchStatus];
const rows: Row[] = [
  ['Himsagar Mango, early harvest','Himsagar Mango','Fruit','Rajshahi','Barind Mango Growers','mango',2000,1450,120,'open'],
  ['Orchard-picked Langra','Langra Mango','Fruit','Chapainawabganj','Barind Mango Growers','mango',1500,900,105,'open'],
  ['Bombai Lychee','Lychee','Fruit','Dinajpur','Uttor Bagan Collective','lychee',600,0,260,'open'],
  ['Aromatic Chinigura','Chinigura Rice','Rice & Grain','Dinajpur','Uttor Bagan Collective','rice',3000,2200,150,'open'],
  ['Khalisha flower honey','Sundarbans Honey','Honey & Dairy','Satkhira','Uttor Bagan Collective','honey',300,180,950,'open'],
  ['Pond-raised Rui','Freshwater Fish','Fish','Khulna','Barind Mango Growers','fish',800,500,380,'open'],
  ['Winter vegetable box','Seasonal Vegetables','Vegetable','Bogura','Uttor Bagan Collective','vegetables',1000,640,70,'open'],
  ['Amrapali, late season','Amrapali Mango','Fruit','Natore','Barind Mango Growers','mango',1200,1200,110,'open'],
  ['Katari rice','Chinigura Rice','Rice & Grain','Rangpur','Uttor Bagan Collective','rice',900,300,135,'dispatched'],
  ['Pabna mixed vegetables','Seasonal Vegetables','Vegetable','Pabna','Barind Mango Growers','vegetables',700,100,65,'delivered'],
  ['Sundarbans raw honey','Sundarbans Honey','Honey & Dairy','Khulna','Uttor Bagan Collective','honey',200,0,900,'delivered'],
  ['Flood-hit Lychee lot','Lychee','Fruit','Rajshahi','Barind Mango Growers','lychee',500,500,240,'cancelled'],
];
export const batches: Batch[] = rows.map(([title,cropName,category,district,farmName,tag,totalKg,availableKg,pricePerKg,status], i) => ({
  id: `b${i + 1}`, title, cropName, category, district, farmName, totalKg, availableKg, pricePerKg, status,
  image: `https://loremflickr.com/800/600/${tag}?lock=${i + 11}`,
  description: `Grown in ${district} and packed by ${farmName} after harvest.`,
  harvestDate: new Date(Date.UTC(2027, status === 'open' ? 1 + (i % 6) : 0, 5 + i)).toISOString(),
  minOrderKg: 5, deliveryCharge: 100, createdAt: new Date(Date.UTC(2026, 11, 20 - i)).toISOString(),
}));
