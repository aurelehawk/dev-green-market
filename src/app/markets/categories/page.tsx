import Link from 'next/link';
import Image from 'next/image';
import { Card, CardHeader } from "@/components/ui/card";
import { getCollectionData } from '@/services/firestore';
import type { Category } from '@/types';

export default async function CategoriesPage() {
  const categories = await getCollectionData<Category>('categories');

  // This mapping can be improved by storing image URLs directly in the category documents in Firestore.
  const categoryImages: Record<string, string> = {
    'Vegetables': "https://images.unsplash.com/photo-1757583011787-df2dffdcb9e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8dmVnZXRhYmxlJTIwc3RhbGx8ZW58MHx8fHwxNzY1OTc4ODU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    'Fruits': "https://images.unsplash.com/photo-1683688684067-b87a189c7503?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxvcmdhbmljJTIwZnJ1aXR8ZW58MHx8fHwxNzY1OTc4ODU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    'Bakery': "https://images.unsplash.com/photo-1738101840141-59f84501bdd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxiYWtlcnklMjBnb29kc3xlbnwwfHx8fDE3NjU5Nzg4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    'Dairy': "https://images.unsplash.com/photo-1523473827533-2a64d0d36748?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxkYWlyeSUyMHByb2R1Y3RzfGVufDB8fHx8MTc2NTkyNDMyNHww&ixlib=rb-4.1.0&q=80&w=1080",
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Shop by Category</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const imageUrl = categoryImages[category.name] || 'https://picsum.photos/seed/placeholder/500/300';
          return (
          <Link key={category.uid} href={`/markets/categories/${category.uid}`}>
            <Card className="relative overflow-hidden group">
              <CardHeader className="p-0">
                <div className="aspect-[5/3] w-full">
                    <Image
                      src={imageUrl}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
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
