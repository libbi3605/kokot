
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Mail, HelpCircle } from "lucide-react"

export default function FAQPage() {
  const faqs = [
    {
      question: "What does 'all-inclusive' mean for your packages?",
      answer: "Our all-inclusive packages are designed for a worry-free experience. They typically include round-trip flights from major European hubs, luxury accommodations, all meals and drinks at the resort, airport transfers, and all listed activities and experiences in the itinerary. There are no hidden fees."
    },
    {
      question: "Are flights always from Germany?",
      answer: "Our primary market is Europe, with a focus on seamless travel from Germany. However, we can often arrange flights from other major European cities like Vienna, Zurich, Amsterdam, and Paris. Please contact us to discuss your specific travel needs."
    },
    {
      question: "Can I customize an itinerary?",
      answer: "Yes, to an extent. While our packages are curated for the best experience, we can often accommodate requests for longer stays, room upgrades, or special arrangements for occasions like anniversaries or birthdays. For fully bespoke travel, please use our AI Travel Quiz or contact our support team."
    },
    {
      question: "What is the AI Travel Style Quiz?",
      answer: "Our AI Travel Style Quiz is a short, fun questionnaire that analyzes your travel preferences to recommend the perfect destinations for you. Upon completion, you also unlock a special personalized discount for your recommended packages."
    },
    {
      question: "How does the 'Compare Packages' feature work?",
      answer: "You can add up to three different travel packages to your comparison list by clicking the 'plus' icon on any destination card. Then, navigate to the 'Compare' page to see a side-by-side breakdown of their features, pricing, and itineraries."
    },
    {
      question: "What kind of support do you offer during the trip?",
      answer: "We offer 24/7 concierge service from the moment you book until you return home. Your personal travel concierge can assist with any requests, changes, or issues that may arise during your journey."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <HelpCircle className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Frequently Asked Questions</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Find quick answers to common questions about our packages, services, and booking process.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
             <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-bold hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/80">
                  {faq.answer}
                </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-20 text-center p-8 border-2 border-dashed border-primary/30 rounded-lg">
            <h3 className="font-headline text-2xl font-bold text-primary">Still have questions?</h3>
            <p className="text-foreground/70 mt-2 mb-6">Our expert travel consultants are here to help. Reach out to us anytime.</p>
            <a href="mailto:support@exoticescapes.com" className="inline-flex items-center gap-2 text-primary font-bold">
                <Mail className="w-5 h-5"/>
                support@exoticescapes.com
            </a>
        </div>
      </div>
    </div>
  );
}
