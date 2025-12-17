'use client';

import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import CartItem from './components/CartItem';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const formattedTotalPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(totalPrice);
  
  const shippingCost = 5.00;
  const tax = totalPrice * 0.08;
  const grandTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(totalPrice + shippingCost + tax);

  if (items.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center text-center py-20">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-6 text-2xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
            <Button asChild className="mt-6">
                <Link href="/markets/products">Start Shopping</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Shopping Cart ({totalItems} items)</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {items.map((item) => (
                <CartItem key={item.uid} item={item} />
              ))}
            </div>
          </CardContent>
          <CardFooter className="mt-4">
              <Button variant="outline" onClick={clearCart}>Clear Cart</Button>
          </CardFooter>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formattedTotalPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(shippingCost)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (8%)</span>
              <span>{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(tax)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{grandTotal}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" size="lg">Proceed to Checkout</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
