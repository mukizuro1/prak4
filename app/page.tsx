import { products } from "@/data/products";
import ProductGrid from "@/components/ui/ProductGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Каталог товаров</h1>
          <p className="text-lg md:text-xl opacity-90">Лучшие товары по отличным ценам</p>
          <p className="text-sm mt-4 opacity-75">Всего товаров: 12</p>
        </div>
      </div>
      <ProductGrid products={products} />
    </main>
  );
}