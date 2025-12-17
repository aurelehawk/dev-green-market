
"use client";

import { DataTable } from "./data-table";
import { columns } from "./columns";
import type { User } from "@/types";

interface UsersClientProps {
  data: User[];
}

export const UsersClient: React.FC<UsersClientProps> = ({ data }) => {
  return <DataTable columns={columns} data={data} />;
};
