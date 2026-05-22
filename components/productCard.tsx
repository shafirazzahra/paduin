import Image from 'next/image';
import { Star } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: string;
  rating: number;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-square bg-pink-100 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div> 

      <div className="p-4">
        <div className="flex gap-1 mb-2">
          {[...Array(product.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        <h3 className="font-medium text-gray-800 line-clamp-2 mb-2 min-h-[48px]">
          {product.name}
        </h3>

        <div className="flex items-center justify-between">
          <span className="font-semibold text-lg">{product.price}</span>
          <button className="text-xs text-red-500 px-4 py-2 rounded-full transition">
            Almoust sould out
          </button>
        </div>
      </div>
    </div>
  );
}
