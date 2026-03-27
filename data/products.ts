import { Product } from "@/types/product";

export const products: Product[] = [
  { id: 1, name: "Ноутбук Apple MacBook Air M2", price: 99990, description: "13.6-дюймовый дисплей, 8GB RAM, 256GB SSD", category: "Электроника", rating: 4.8, inStock: true },
  { id: 2, name: "Смартфон Samsung Galaxy S23", price: 64990, description: "6.1-дюймовый Dynamic AMOLED, 128GB", category: "Электроника", rating: 4.7, inStock: true },
  { id: 3, name: "Наушники Sony WH-1000XM5", price: 29990, description: "Беспроводные, шумоподавление", category: "Аксессуары", rating: 4.9, inStock: true },
  { id: 4, name: "iPad Pro 11", price: 79990, description: "M2 чип, 128GB, Liquid Retina", category: "Электроника", rating: 4.8, inStock: false },
  { id: 5, name: "Клавиатура Logitech MX Keys", price: 10990, description: "Беспроводная, подсветка", category: "Аксессуары", rating: 4.6, inStock: true },
  { id: 6, name: "Монитор LG 27UL850-W", price: 44990, description: "27 дюймов, 4K UHD, USB-C", category: "Электроника", rating: 4.7, inStock: true },
  { id: 7, name: "Мышь Apple Magic Mouse", price: 8990, description: "Беспроводная, мультитач", category: "Аксессуары", rating: 4.4, inStock: true },
  { id: 8, name: "Apple Watch Series 9", price: 45990, description: "GPS, 41mm, датчик сердца", category: "Электроника", rating: 4.8, inStock: true },
  { id: 9, name: "Зарядное устройство Anker 65W", price: 3990, description: "Быстрая зарядка, 3 порта", category: "Аксессуары", rating: 4.5, inStock: true },
  { id: 10, name: "Планшет Xiaomi Pad 6", price: 32990, description: "11 дюймов, 128GB", category: "Электроника", rating: 4.6, inStock: false },
  { id: 11, name: "Фитнес-браслет Xiaomi Mi Band 8", price: 3990, description: "AMOLED, 14 дней работы", category: "Аксессуары", rating: 4.7, inStock: true },
  { id: 12, name: "Внешний SSD Samsung T7", price: 12990, description: "1TB, скорость до 1050MB/s", category: "Аксессуары", rating: 4.8, inStock: true },
];