import ProductCard from "./components/ProductCard";
import { getCollectionData } from "@/services/firestore";
import type { Product } from "@/types";

export default async function ProductsPage() {
  const products = await getCollectionData<Product>('products');

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.uid} product={product} />
        ))}
      </div>
    </div>
  );
}
