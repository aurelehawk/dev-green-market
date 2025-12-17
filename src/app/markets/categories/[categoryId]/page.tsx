import { notFound } from 'next/navigation';
import { mockProducts, mockCategories } from "@/lib/mock-data";
import ProductCard from "../../products/components/ProductCard";

export default function CategoryProductsPage({ params }: { params: { categoryId: string } }) {
  const category = mockCategories.find((c) => c.uid === params.categoryId);
  
  if (!category) {
    notFound();
  }

  const products = mockProducts.filter((p) => p.categoryId === params.categoryId);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
      <p className="text-muted-foreground mb-8">{category.description}</p>
      
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.uid} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">No products found in this category yet.</p>
        </div>
      )}
    </div>
  );
}
