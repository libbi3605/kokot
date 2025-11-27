
import { Newspaper } from "lucide-react";

export default function PressPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <Newspaper className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Press & Media</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Welcome to the Exotic Escapes press room. For media inquiries, please contact our public relations team.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <div className="p-8 border-2 border-dashed border-primary/30 rounded-lg text-center">
            <h3 className="font-headline text-2xl font-bold text-primary">Media Inquiries</h3>
            <p className="text-foreground/70 mt-2 mb-6">For press kits, interviews, or other media-related questions, please email us at:</p>
            <a href="mailto:press@exoticescapes.com" className="inline-flex items-center gap-2 text-primary font-bold">
                press@exoticescapes.com
            </a>
        </div>
      </div>
    </div>
  );
}
