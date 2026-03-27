"use client";

import { Product } from "@/types/product";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart } from "lucide-react";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const handleAddToCart = (productName: string) => {
    alert(`Товар "${productName}" добавлен в корзину!`);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {products.map((product) => (
        <Card key={product.id} className="flex flex-col h-full hover:shadow-lg transition-shadow">
          <CardHeader className="p-4">
            <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center mb-2">
              <span className="text-4xl">📦</span>
            </div>
            <CardTitle className="text-lg">{product.name}</CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="ml-1 text-sm">{product.rating}</span>
              </div>
              <Badge variant="outline">{product.category}</Badge>
              {!product.inStock && <Badge variant="destructive">Нет в наличии</Badge>}
            </div>
          </CardHeader>
          <CardContent className="flex-grow p-4 pt-0">
            <p className="text-gray-600 text-sm">{product.description}</p>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-600">
              {product.price.toLocaleString()} ₽
            </div>
            <Button onClick={() => handleAddToCart(product.name)} disabled={!product.inStock}>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Купить
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}