
import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <ShieldCheck className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Privacy Policy</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Your privacy is important to us. This policy outlines how we collect, use, and protect your data.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16 prose dark:prose-invert prose-lg">
        <p className="lead">At Exotic Escapes, we are committed to protecting the privacy and security of our customers and site visitors. The information below details how we use the information we collect about you and the rights you have in relation to it.</p>

        <h2>1. Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul>
          <li><strong>Personal Identification Information:</strong> Name, email address, phone number, etc., when you book a trip, create an account, or subscribe to our newsletter.</li>
          <li><strong>Booking Information:</strong> Details of the travel packages you book, including destinations, dates, and preferences.</li>
          <li><strong>Payment Information:</strong> Credit/debit card details, which are processed securely by our payment partners. We do not store full card details.</li>
          <li><strong>Technical Data:</strong> IP address, browser type, and version, time zone setting and location, operating system and platform, and other technology on the devices you use to access this website.</li>
          <li><strong>Usage Data:</strong> Information about how you use our website, products, and services, including responses to our AI Travel Style Quiz.</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <p>We use your information for the following purposes:</p>
        <ul>
          <li>To process and manage your bookings and to provide you with the services you have requested.</li>
          <li>To personalize your experience on our website, including using our AI tools to provide tailored travel recommendations.</li>
          <li>To communicate with you about your booking, and to send you marketing communications if you have opted in.</li>
          <li>To improve our website, services, and marketing efforts.</li>
          <li>For security purposes and to prevent fraud.</li>
        </ul>

        <h2>3. Use of Cookies</h2>
        <p>Our website uses cookies to distinguish you from other users of our website. This helps us to provide you with a good experience when you browse our website and also allows us to improve our site. By continuing to browse the site, you are agreeing to our use of cookies.</p>

        <h2>4. Data Security</h2>
        <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed. We limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know.</p>

        <h2>5. Your Legal Rights</h2>
        <p>Under certain circumstances, you have rights under data protection laws in relation to your personal data. These include the right to:</p>
        <ul>
          <li>Request access to your personal data.</li>
          <li>Request correction of your personal data.</li>
          <li>Request erasure of your personal data.</li>
          <li>Object to processing of your personal data.</li>
          <li>Request restriction of processing your personal data.</li>
          <li>Request transfer of your personal data.</li>
          <li>Right to withdraw consent.</li>
        </ul>
        <p>If you wish to exercise any of the rights set out above, please contact us.</p>

        <h2>6. Changes to this Privacy Policy</h2>
        <p>We may update this policy from time to time. The latest version will always be available on this page. This policy was last updated on {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}.</p>
      </div>
    </div>
  );
}
