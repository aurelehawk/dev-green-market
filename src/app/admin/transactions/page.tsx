import { TransactionsClient } from "./components/client";
import { getCollectionData } from "@/services/firestore";
import type { Transaction } from "@/types";

export default async function TransactionsPage() {
  const transactions = await getCollectionData<Transaction>('transactions');

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Transactions ({transactions.length})</h1>
      </div>
      <TransactionsClient data={transactions} />
    </div>
  );
}
