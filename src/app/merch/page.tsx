'use client';

import { useState } from 'react';
import Image from 'next/image';
import { getMerchItems, voucherOptions, type MerchItem } from '@/lib/merch';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShoppingBag, Ticket, MountainSnow } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createCheckoutSession } from '@/app/actions/create-checkout-session';

function MerchCard({ item }: { item: MerchItem }) {
  const { toast } = useToast();

  const handleAddToCart = () => {
    toast({
      title: 'Added to Cart',
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-2">
      <CardHeader className="p-0 relative">
        <div className="relative h-72 w-full">
          {item.image && (
            <Image
              src={item.image.imageUrl}
              alt={item.image.description}
              fill
              className="object-cover animate-kenburns"
              data-ai-hint={item.image.imageHint}
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 bg-card">
        <h3 className="font-headline text-xl font-bold mb-2 text-primary">{item.name}</h3>
        <p className="text-sm text-foreground/70 line-clamp-2">{item.description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center bg-card border-t border-primary/10">
        <p className="font-bold text-2xl text-primary">€{item.price.toFixed(2)}</p>
        <Button onClick={handleAddToCart}>Add to Cart</Button>
      </CardFooter>
    </Card>
  );
}

export default function MerchPage() {
  const merchItems = getMerchItems();
  const [voucherAmount, setVoucherAmount] = useState(voucherOptions[3].toString());
  const { toast } = useToast();
  const [isCreatingCheckout, setIsCreatingCheckout] = useState(false);

  const handleBuyVoucher = async () => {
    setIsCreatingCheckout(true);
    try {
      const response = await createCheckoutSession({
        amount: Number(voucherAmount),
        currency: 'eur',
        name: `Exotic Escapes Gift Voucher €${voucherAmount}`,
      });

      if (response.error || !response.url) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: response.error || 'Could not create payment session. Please try again.',
        });
        setIsCreatingCheckout(false);
        return;
      }
      
      window.location.href = response.url;
    } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'An unexpected error occurred. Please try again.',
        });
        setIsCreatingCheckout(false);
    }
  };

  return (
    <div>
        <div className="container mx-auto px-4 py-24">
            <div className="text-center max-w-3xl mx-auto">
                <ShoppingBag className="mx-auto h-16 w-16 text-primary mb-6" />
                <h1 className="font-headline text-5xl md:text-6xl text-primary">Merchandise & Gift Vouchers</h1>
                <p className="text-lg text-foreground/70 mt-4">
                Take a piece of your journey home with you. Explore our exclusive merchandise or give the gift of travel with a voucher.
                </p>
            </div>

            <section className="mt-20">
                 <h2 className="font-headline text-4xl font-bold mb-8 border-b-2 border-primary/20 pb-4 text-primary/90 flex items-center gap-4"><Ticket/> Gift Vouchers</h2>
                <Card className="overflow-hidden md:shadow-2xl border-primary/20 grid md:grid-cols-2 items-center">
                    <div className="order-1 md:order-2 h-64 md:h-[450px] relative bg-black/90 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/20 opacity-30"></div>
                        <div className="relative">
                            <MountainSnow 
                                className="w-40 h-40 text-cyan-300"
                                style={{ filter: 'drop-shadow(0 0 5px currentColor) drop-shadow(0 0 15px currentColor)'}}
                            />
                            <div className="absolute inset-0 animate-pulse duration-1000">
                                <MountainSnow 
                                    className="w-40 h-40 text-cyan-300 opacity-75"
                                    style={{ filter: 'drop-shadow(0 0 10px currentColor) drop-shadow(0 0 25px currentColor)'}}
                                />
                            </div>
                        </div>
                    </div>
                     <div className="p-8 md:p-12 order-2 md:order-1">
                        <CardHeader className="p-0 mb-8">
                            <CardTitle className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">Give the Gift of Adventure</CardTitle>
                            <CardDescription className="text-lg text-foreground/70">
                                Perfect for any occasion, an Exotic Escapes gift voucher is a passport to unforgettable memories. Choose an amount and send your loved one on their next dream journey.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="flex flex-col sm:flex-row gap-4 items-center">
                                <Select value={voucherAmount} onValueChange={setVoucherAmount}>
                                    <SelectTrigger className="w-full sm:w-[180px] h-12 text-lg">
                                        <SelectValue placeholder="Amount" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {voucherOptions.map(amount => (
                                        <SelectItem key={amount} value={amount.toString()}>€{amount}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Button onClick={handleBuyVoucher} size="lg" className="w-full sm:w-auto h-12 text-base" disabled={isCreatingCheckout}>
                                    {isCreatingCheckout ? 'Processing...' : 'Buy Voucher'}
                                </Button>
                            </div>
                        </CardContent>
                    </div>
                </Card>
            </section>

            <section className="mt-24">
                <h2 className="font-headline text-4xl font-bold mb-8 border-b-2 border-primary/20 pb-4 text-primary/90">Exclusive Merchandise</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {merchItems.map(item => (
                    <MerchCard key={item.id} item={item} />
                    ))}
                </div>
            </section>
        </div>
    </div>
  );
}
