
import { Award, Gift, Globe, HeartHandshake, Plane, Sparkles, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Hero } from '@/components/hero';

export default function WhyChooseUsPage() {
  const features = [
    {
      icon: <Plane className="w-8 h-8 text-primary" />,
      title: 'Truly All-Inclusive',
      description: 'Your journey begins the moment you leave home. Our packages include flights from major European hubs, airport transfers, luxury accommodations, and curated activities. No hidden costs, no stress.'
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: 'Unparalleled Luxury',
      description: 'We partner with world-renowned hotel groups like Anantara to provide you with an exceptional standard of comfort, service, and style in every destination.'
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: 'Expertly Curated Experiences',
      description: 'Our itineraries are more than just a schedule. They are handcrafted journeys designed by travel experts to immerse you in the local culture and create lifelong memories.'
    },
     {
      icon: <Trophy className="w-8 h-8 text-primary" />,
      title: 'A Legacy of Trust',
      description: 'As a multi-award-winning agency, we hold a Certificate of Excellence for our unwavering commitment to reliability, quality, and customer satisfaction.'
    },
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: 'AI-Personalized Planning',
      description: 'Our unique AI Travel Style Quiz analyzes your preferences to recommend the perfect destination and craft a bespoke itinerary, complete with a personalized discount.'
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-primary" />,
      title: 'Dedicated Support',
      description: 'From your first click to your flight home, our dedicated support team is here to ensure your travel is seamless, safe, and absolutely unforgettable.'
    },
  ];

  return (
    <div>
        <div className="relative h-[40vh] w-full flex items-center justify-center text-white">
             <div className="absolute inset-0 bg-primary/80" />
            <div className="relative z-10 text-center p-4">
                <h1 className="font-headline text-4xl md:text-6xl font-bold drop-shadow-lg">
                Why Choose Exotic Escapes?
                </h1>
                <p className="max-w-2xl mx-auto text-lg md:text-xl mt-4 drop-shadow-md">
                We turn dream vacations into perfectly planned realities.
                </p>
            </div>
        </div>
      
      <section className="py-12 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xl text-muted-foreground mb-16">
              Born from a passion for exploration and a commitment to quality, Exotic Escapes is a proud family-owned company from Germany. We believe luxury travel should be effortless and deeply personal. We go beyond just booking hotels and flights; we craft complete, end-to-end experiences that begin the moment you decide to explore the world. Here’s what sets us apart.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/10">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
