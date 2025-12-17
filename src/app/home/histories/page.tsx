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
import { mockTransactions } from "@/lib/mock-data";
import { mockUsers } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export default function OrderHistoryPage() {
  // Assuming a logged-in user with uid 'user-2' for demonstration
  const userId = 'user-2';
  const userTransactions = mockTransactions.filter(t => t.userId === userId);
  const user = mockUsers.find(u => u.uid === userId);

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
