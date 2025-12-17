'use client'

import { useEffect, useState } from 'react';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-product-recommendations';
import type { PersonalizedRecommendationsOutput } from '@/ai/flows/personalized-product-recommendations';
import { mockProducts } from '@/lib/mock-data';
import type { Product } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export function Recommendations() {
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock user data for demonstration
    const mockUserData = {
      userId: 'user-123',
      purchaseHistory: ['prod-001', 'prod-003'], // User bought Carrots and Apples
    };

    async function fetchRecommendations() {
      try {
        const result = await getPersonalizedRecommendations(mockUserData);
        if (result && result.productRecommendations) {
            // In a real app, you would fetch product details from your backend.
            // Here, we'll filter our mock data.
            const products = mockProducts.filter(p => result.productRecommendations.includes(p.uid));
            setRecommendedProducts(products);
        }
      } catch (error) {
        console.error("Failed to get recommendations:", error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchRecommendations();
  }, []);

  if (loading) {
    return (
        <div className="flex space-x-4">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-2">
                    <Skeleton className="h-32 w-48 rounded-lg" />
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-4 w-20" />
                </div>
            ))}
        </div>
    );
  }
  
  if (!recommendedProducts.length) {
    return <p className="text-muted-foreground">No recommendations for you right now. Check back later!</p>;
  }

  return (
    <Carousel opts={{ align: "start", loop: true }} className="w-full">
      <CarouselContent>
        {recommendedProducts.map((product) => (
          <CarouselItem key={product.uid} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6 flex-col gap-2">
                   <div className="relative h-32 w-full rounded-lg overflow-hidden">
                        <Image src={product.imageUrl || 'https://picsum.photos/seed/placeholder/400/300'} alt={product.name} fill className="object-cover" />
                    </div>
                  <h4 className="text-lg font-semibold">{product.name}</h4>
                  <p className="text-muted-foreground text-sm">{product.description}</p>
                   <Button variant="outline" size="sm" className="mt-auto">View Product</Button>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
