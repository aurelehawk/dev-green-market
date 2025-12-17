import { mockProducts } from "@/lib/mock-data";
import ProductCard from "./components/ProductCard";

export default function ProductsPage() {
  const products = mockProducts;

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
