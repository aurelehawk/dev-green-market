"use client";

import { DataTable } from "./data-table";
import { columns } from "./columns";
import type { Transaction } from "@/types";

interface TransactionsClientProps {
  data: Transaction[];
}

export const TransactionsClient: React.FC<TransactionsClientProps> = ({ data }) => {
  return <DataTable columns={columns} data={data} />;
};
