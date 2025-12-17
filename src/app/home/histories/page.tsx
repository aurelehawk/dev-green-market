'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getCollectionData } from "@/services/firestore";
import type { Transaction, User } from "@/types";
import { useEffect, useState } from "react";

export default function OrderHistoryPage() {
  // In a real app, you would get the current user's ID from an auth context
  const userId = 'user-2'; // Mocking user id for now
  const [userTransactions, setUserTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      setLoading(true);
      const allTransactions = await getCollectionData<Transaction>('transactions');
      const filteredTransactions = allTransactions.filter(t => t.userId === userId);
      setUserTransactions(filteredTransactions);
      setLoading(false);
    }
    fetchHistory();
  }, [userId])

  if (loading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Order History</CardTitle>
                <CardDescription>A list of all your past and current orders.</CardDescription>
            </CardHeader>
            <CardContent className="text-center p-8">
                <p className="text-muted-foreground">Loading your order history...</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Order History</CardTitle>
        <CardDescription>A list of all your past and current orders.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {userTransactions.map((transaction) => (
              <TableRow key={transaction.uid}>
                <TableCell className="font-medium">#{transaction.uid.slice(-6)}</TableCell>
                <TableCell>{new Date(transaction.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant={transaction.status === 'Completed' ? 'default' : 'secondary'}>
                    {transaction.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(transaction.totalPrice)}
                </TableCell>
                <TableCell className="text-right">
                    <Button variant="outline" size="sm">View Details</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {userTransactions.length === 0 && (
            <div className="text-center text-muted-foreground p-8">You haven't placed any orders yet.</div>
        )}
      </CardContent>
    </Card>
  );
}
