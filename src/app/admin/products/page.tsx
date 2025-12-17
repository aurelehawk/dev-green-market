import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ProductsClient } from "./components/client";
import { mockProducts } from "@/lib/mock-data";

export default async function ProductsPage() {
  // In a real app, you would fetch this data from Firebase
  const products = mockProducts;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Products ({products.length})</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>
      <ProductsClient data={products} />
    </div>
  );
}
