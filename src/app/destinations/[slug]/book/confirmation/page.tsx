import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-lg text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
            <CheckCircle2 className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl pt-4 font-normal">Reservation Confirmed!</CardTitle>
          <CardDescription className="text-base">
            Thank you for booking with Exotic Escapes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">
            Your journey is just around the corner. A confirmation email with your trip details has been sent to your inbox. We look forward to welcoming you.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/destinations">Explore More</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
