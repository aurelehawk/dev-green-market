'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockProducts, mockCategories } from '@/lib/mock-data';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: { productId: string } }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  
  const product = mockProducts.find((p) => p.uid === params.productId);

  if (!product) {
    notFound();
  }
  
  const category = mockCategories.find((c) => c.uid === product.categoryId);
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(product.price);

  const handleQuantityChange = (amount: number) => {
    setQuantity(prev => Math.max(1, prev + amount));
  };
  
  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <div className="relative aspect-square w-full max-w-lg mx-auto overflow-hidden rounded-lg shadow-lg">
        <Image
          src={product.imageUrl || 'https://picsum.photos/seed/placeholder/600/600'}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      <div>
        <span className="text-sm font-medium text-primary">{category?.name || 'Category'}</span>
        <h1 className="text-3xl md:text-4xl font-bold mt-2">{product.name}</h1>
        <p className="mt-4 text-muted-foreground text-lg">{product.description}</p>
        
        <div className="mt-6">
          <p className="text-4xl font-bold">{formattedPrice}</p>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
              <Minus className="h-4 w-4" />
            </Button>
            <Input 
              type="number"
              className="w-16 text-center"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              min="1"
            />
            <Button variant="outline" size="icon" onClick={() => handleQuantityChange(1)}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <Button size="lg" onClick={handleAddToCart}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </div>
        
        <div className="mt-8 space-x-2">
            {product.tags.map(tag => (
                <span key={tag} className="inline-block bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm font-semibold">
                    #{tag}
                </span>
            ))}
        </div>
      </div>
    </div>
  );
}
