'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { CartItem as CartItemType } from '@/types';
import { useCart } from '@/hooks/use-cart';
import { X, Plus, Minus } from 'lucide-react';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateItemQuantity, removeItem } = useCart();
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(item.price);
  
  const handleQuantityChange = (amount: number) => {
    updateItemQuantity(item.uid, item.quantity + amount);
  };

  return (
    <div className="flex items-center p-4">
      <div className="relative h-20 w-20 rounded-md overflow-hidden mr-4">
        <Image src={item.imageUrl || 'https://picsum.photos/seed/placeholder/100/100'} alt={item.name} fill className="object-cover" />
      </div>
      <div className="flex-grow">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-muted-foreground">{formattedPrice}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(-1)}>
          <Minus className="h-4 w-4" />
        </Button>
        <Input 
          type="number" 
          className="w-14 h-8 text-center"
          value={item.quantity} 
          onChange={(e) => updateItemQuantity(item.uid, Number(e.target.value))}
          min="0"
        />
        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(1)}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="ml-4">
        <Button variant="ghost" size="icon" onClick={() => removeItem(item.uid)}>
          <X className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
