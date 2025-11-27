
import { Rss } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <Rss className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Travel Journeys: The Blog</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Stories, tips, and inspiration from the world of luxury travel.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16">
         <Card>
            <CardHeader>
                <CardTitle>Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Our travel blog is currently under construction. We are busy curating incredible stories and expert travel tips for you.</p>
                 <p className="text-muted-foreground mt-4">Please check back soon for updates!</p>
                 <Button asChild variant="link" className="mt-4 px-0">
                    <Link href="/destinations">Explore our destinations in the meantime</Link>
                 </Button>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
