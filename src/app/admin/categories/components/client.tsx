
"use client";

import { DataTable } from "./data-table";
import { columns } from "./columns";
import type { Category } from "@/types";

interface CategoriesClientProps {
  data: Category[];
}

export const CategoriesClient: React.FC<CategoriesClientProps> = ({ data }) => {
  return <DataTable columns={columns} data={data} />;
};
