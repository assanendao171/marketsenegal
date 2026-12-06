import React from 'react';
import { MapPin } from 'lucide-react';
import { ProductItem } from '../../data/products';
import { SmartImage } from '../common/SmartImage';

interface ProductCardProps {
  product: ProductItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-forest-200 hover:shadow-elevated">
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-50">
        <SmartImage
          src={product.image}
          fallbackSrc={product.fallbackImage}
          alt={`${product.name} — ${product.category}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-forest-950/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-semibold text-forest-950">
            {product.name}
          </h3>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-forest-800/80">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-forest-100 pt-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-forest-700">
            <MapPin className="h-3.5 w-3.5 text-sun-600" aria-hidden="true" />
            {product.terroir}
          </span>
          <span className="rounded-full bg-forest-50 px-2.5 py-1 font-medium text-forest-700">
            Présentation illustrative
          </span>
        </div>
      </div>
    </article>
  );
};
