import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ProductsClient } from "./components/client";
import { getCollectionData } from "@/services/firestore";
import type { Product } from "@/types";

export default async function ProductsPage() {
  const products = await getCollectionData<Product>('products');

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
