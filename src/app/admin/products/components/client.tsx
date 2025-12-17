
"use client";

import { DataTable } from "./data-table";
import { columns } from "./columns";
import type { Product } from "@/types";

interface ProductsClientProps {
  data: Product[];
}

export const ProductsClient: React.FC<ProductsClientProps> = ({ data }) => {
  return <DataTable columns={columns} data={data} />;
};
