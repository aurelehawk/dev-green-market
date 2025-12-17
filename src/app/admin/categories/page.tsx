import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { CategoriesClient } from "./components/client";
import { getCollectionData } from "@/services/firestore";
import type { Category } from "@/types";

export default async function CategoriesPage() {
  const categories = await getCollectionData<Category>('categories');

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Categories ({categories.length})</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Category
        </Button>
      </div>
      <CategoriesClient data={categories} />
    </div>
  );
}
