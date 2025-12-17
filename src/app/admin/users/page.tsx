import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { UsersClient } from "./components/client";
import { getCollectionData } from "@/services/firestore";
import type { User } from "@/types";

export default async function UsersPage() {
  const users = await getCollectionData<User>('users');

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Users ({users.length})</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add User
        </Button>
      </div>
      <UsersClient data={users} />
    </div>
  );
}
