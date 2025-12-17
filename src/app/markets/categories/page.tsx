import Link from 'next/link';
import Image from 'next/image';
import { Card, CardHeader } from "@/components/ui/card";
import { placeholderImages } from '@/lib/placeholder-images';
import { getCollectionData } from '@/services/firestore';
import type { Category } from '@/types';

export default async function CategoriesPage() {
  const categories = await getCollectionData<Category>('categories');

  const categoryImages = {
    'cat-1': placeholderImages.find(p => p.id === 'category-1'),
    'cat-2': placeholderImages.find(p => p.id === 'category-3'), // using dairy for fruits as placeholder
    'cat-3': placeholderImages.find(p => p.id === 'category-2'),
    'cat-4': placeholderImages.find(p => p.id === 'category-3'),
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Shop by Category</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const image = categoryImages[category.uid as keyof typeof categoryImages];
          return (
          <Link key={category.uid} href={`/markets/categories/${category.uid}`}>
            <Card className="relative overflow-hidden group">
              <CardHeader className="p-0">
                <div className="aspect-[5/3] w-full">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h2 className="text-2xl font-bold text-white tracking-wider">{category.name}</h2>
                </div>
              </CardHeader>
            </Card>
          </Link>
        )})}
      </div>
    </div>
  );
}
