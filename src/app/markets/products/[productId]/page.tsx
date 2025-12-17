'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { getDocumentData, getCollectionData } from '@/services/firestore';
import type { Product, Category } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductDetailPage({ params }: { params: { productId: string } }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const fetchedProduct = await getDocumentData<Product>('products', params.productId);
      if (fetchedProduct) {
        setProduct(fetchedProduct);
        const allCategories = await getCollectionData<Category>('categories');
        setCategory(allCategories.find(c => c.uid === fetchedProduct.categoryId) || null);
      } else {
        notFound();
      }
      setLoading(false);
    }
    fetchData();
  }, [params.productId]);


  if (loading || !product) {
    return (
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="relative aspect-square w-full max-w-lg mx-auto overflow-hidden rounded-lg shadow-lg">
                <Skeleton className="h-full w-full" />
            </div>
            <div>
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-10 w-3/4 mb-4" />
                <Skeleton className="h-20 w-full mb-6" />
                <Skeleton className="h-12 w-32 mb-8" />
                <div className="flex gap-4">
                    <Skeleton className="h-12 w-48" />
                    <Skeleton className="h-12 w-36" />
                </div>
            </div>
        </div>
    )
  }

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
