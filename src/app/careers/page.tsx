
import { Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <Briefcase className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Careers at Exotic Escapes</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Join our passionate team and help us craft unforgettable travel experiences.
        </p>
      </div>

       <div className="max-w-4xl mx-auto mt-16">
         <Card>
            <CardHeader>
                <CardTitle>Current Openings</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">There are currently no open positions. Please check back later or follow us on social media for announcements.</p>
                </div>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
