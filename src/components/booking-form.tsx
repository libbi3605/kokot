'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { CalendarIcon, Users, CreditCard, Sparkles, Percent } from 'lucide-react';
import { format } from 'date-fns';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { createPaymentIntent } from '@/app/actions/create-payment-intent';

const bookingFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  travelers: z.coerce.number().min(1, { message: 'At least one traveler is required.' }).max(10, { message: 'Maximum 10 travelers.' }),
  date: z.date({ required_error: 'A travel date is required.' }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const defaultValues: Partial<BookingFormValues> = {
  name: '',
  email: '',
  travelers: 1,
};

interface BookingFormProps {
  onFormSubmit: () => void;
  totalPrice: number;
}

export function BookingForm({ onFormSubmit, totalPrice }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const { toast } = useToast();
  const stripe = useStripe();
  const elements = useElements();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues,
  });

  const onSubmit = async (data: BookingFormValues) => {
    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      toast({
        variant: 'destructive',
        title: 'Payment system not ready',
        description: 'Please wait a moment and try again.',
      });
      return;
    }

    setIsSubmitting(true);
    setPaymentError(null);

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setPaymentError('Payment details are not ready. Please try again.');
      setIsSubmitting(false);
      return;
    }
    
    // Calculate deposit amount
    const finalPriceWithDiscount = totalPrice * 0.95;
    const depositAmount = finalPriceWithDiscount * 0.5;

    // 1. Create a PaymentIntent on the server
    const intentResponse = await createPaymentIntent({
      amount: depositAmount,
      currency: 'usd',
    });

    if (intentResponse.error || !intentResponse.clientSecret) {
      setPaymentError(intentResponse.error || 'Could not initialize payment.');
      setIsSubmitting(false);
      return;
    }

    // 2. Confirm the payment on the client
    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
      intentResponse.clientSecret,
      {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: data.name,
            email: data.email,
          },
        },
      }
    );

    if (stripeError) {
      setPaymentError(stripeError.message || 'An unexpected payment error occurred.');
      setIsSubmitting(false);
      return;
    }

    if (paymentIntent?.status === 'succeeded') {
      toast({
        title: "Payment Successful!",
        description: "Your deposit has been processed.",
      });
      onFormSubmit();
    } else {
      setPaymentError(`Payment failed with status: ${paymentIntent?.status}`);
    }

    setIsSubmitting(false);
  };

  const finalPriceWithDiscount = totalPrice * 0.95;
  const depositAfterDiscount = finalPriceWithDiscount * 0.5;

  const formattedDeposit = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(depositAfterDiscount);

  const cardElementOptions = {
    style: {
      base: {
        color: 'hsl(var(--foreground))',
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: '16px',
        '::placeholder': {
          color: 'hsl(var(--muted-foreground))',
        },
      },
      invalid: {
        color: 'hsl(var(--destructive))',
        iconColor: 'hsl(var(--destructive))',
      },
    },
  };
  
  return (
    <Form {...form}>
       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-4">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                    <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <div className="grid grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="travelers"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Travelers</FormLabel>
                    <FormControl>
                    <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="number" placeholder="2" {...field} className="pl-9" />
                    </div>
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Travel Date</FormLabel>
                    <Popover>
                    <PopoverTrigger asChild>
                        <FormControl>
                        <Button
                            variant={'outline'}
                            className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                        >
                            {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                        </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date() || date < new Date('1900-01-01')}
                        initialFocus
                        />
                    </PopoverContent>
                    </Popover>
                    <FormMessage />
                </FormItem>
                )}
            />
            </div>
        </div>

        <Separator className="border-primary/20" />
        
        <div className="space-y-4">
            <div className="rounded-md border border-primary/50 bg-primary/10 p-4">
                <h3 className="font-bold text-primary flex items-center justify-center gap-2 text-lg"><Sparkles className='h-5 w-5'/> Pay Now & Save!</h3>
                <p className="text-sm text-primary/90 mt-2 text-center">
                    Pay a 50% deposit today to lock in your price and receive an <strong className='font-bold'>additional 5% discount</strong> on the total package price!
                </p>
            </div>
            <div>
                <h3 className="text-lg font-medium">Payment Information</h3>
                <p className="text-sm text-muted-foreground">You will be charged a 50% deposit today. Secured by Stripe.</p>
            </div>
            <div className="p-3 rounded-md border border-input bg-transparent">
              <CardElement options={cardElementOptions} />
            </div>
            {paymentError && <p className="text-sm font-medium text-destructive">{paymentError}</p>}
        </div>
        <div className="p-4 rounded-lg bg-card border border-primary/20 space-y-2">
            <div className="flex justify-between items-center text-sm">
                <p>Total Package Price</p>
                <p>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(totalPrice)}</p>
            </div>
            <div className="flex justify-between items-center text-sm text-primary font-semibold">
                <p className='flex items-center gap-1'><Percent className='h-4 w-4' /> Additional Discount (5%)</p>
                <p>-{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(totalPrice * 0.05)}</p>
            </div>
             <Separator className="border-primary/10"/>
             <div className="flex justify-between items-center font-bold">
                <p>New Total Price</p>
                <p>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(finalPriceWithDiscount)}</p>
            </div>
        </div>

        <Button type="submit" className="w-full text-lg font-bold tracking-wider" size="lg" disabled={isSubmitting || !stripe || !elements}>
          {isSubmitting ? 'Processing...' : `Confirm & Pay 50% Deposit (${formattedDeposit})`}
        </Button>
      </form>
    </Form>
  );
}
