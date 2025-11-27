
import { FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <FileText className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Terms & Conditions</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Please read these terms and conditions carefully before using our services.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16 prose dark:prose-invert prose-lg">
        <p className="lead">Welcome to Exotic Escapes. These terms and conditions outline the rules and regulations for the use of Exotic Escapes's Website, located at exoticescapes.com. By accessing this website we assume you accept these terms and conditions. Do not continue to use Exotic Escapes if you do not agree to take all of the terms and conditions stated on this page.</p>

        <h2>1. Bookings and Payments</h2>
        <p>All bookings are subject to availability. A deposit is required at the time of booking to secure your reservation. The final balance is due 90 days prior to departure. All prices are quoted per person in USD unless otherwise specified and are subject to change.</p>
        
        <h2>2. Cancellations and Refunds</h2>
        <p>Cancellations must be made in writing. The following cancellation fees apply:</p>
        <ul>
          <li>90+ days prior to departure: Loss of deposit.</li>
          <li>60-89 days prior to departure: 50% of total booking cost.</li>
          <li>Less than 60 days prior to departure: 100% of total booking cost.</li>
        </ul>
        <p>We strongly recommend purchasing comprehensive travel insurance to cover any unforeseen circumstances.</p>
        
        <h2>3. Travel Documents</h2>
        <p>It is the traveler's responsibility to ensure they have a valid passport, any necessary visas, and have met all health requirements for their destination. Exotic Escapes is not liable for any costs incurred due to failure to comply with these requirements.</p>

        <h2>4. Use of AI Tools</h2>
        <p>Our AI-powered tools, such as the Travel Style Quiz, are provided as a guide to help you find suitable travel packages. The recommendations are based on the data you provide and our available packages. While we strive for accuracy, the final choice and responsibility for the booking rests with you. Discounts offered through these tools are subject to their own specific terms.</p>

        <h2>5. Limitation of Liability</h2>
        <p>Exotic Escapes acts as an agent for hotels, airlines, and other service providers. We are not liable for any injury, damage, loss, accident, delay, or irregularity which may be occasioned by reason of any defect in any vehicle, or through the acts or default of any company or person engaged in conveying the passenger or in carrying out the arrangements of the tour. We accept no responsibility for losses or additional expenses due to delay or changes in air or other services, sickness, weather, strike, war, quarantine, or other causes.</p>
        
        <h2>6. Changes to these Terms</h2>
        <p>We reserve the right to amend these terms and conditions at any time. The latest version will always be posted on our website, and we encourage you to review it before booking.</p>
      </div>
    </div>
  );
}
