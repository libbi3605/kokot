
import { Globe } from "lucide-react";

export default function ImprintPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <Globe className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Imprint</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Legal disclosure information as required by German law.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16 prose dark:prose-invert prose-lg">
        <h2>Information pursuant to § 5 TMG</h2>
        <p>
          Exotic Escapes GmbH<br />
          Musterstraße 1<br />
          12345 Berlin<br />
          Germany
        </p>

        <h2>Represented by:</h2>
        <p>Max Mustermann, CEO</p>

        <h2>Contact</h2>
        <p>
          Telephone: +49 (0) 30 12345678<br />
          Email: contact@exoticescapes.com
        </p>

        <h2>Register entry</h2>
        <p>
          Entry in the Handelsregister.<br />
          Registering court: Amtsgericht Charlottenburg<br />
          Registration number: HRB 123456 B
        </p>

        <h2>VAT ID</h2>
        <p>
          Sales tax identification number according to §27a Value Added Tax Act:<br />
          DE123456789
        </p>

        <h2>Dispute resolution</h2>
        <p>
          The European Commission provides a platform for online dispute resolution (OS): <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr</a>.
          You can find our email address in the imprint above. We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.
        </p>

        <h3>Liability for Contents</h3>
        <p>
          As service providers, we are liable for own contents of these websites according to Paragraph 7, Sect. 1 German Telemedia Act (TMG). However, according to Paragraphs 8 to 10 German Telemedia Act (TMG), service providers are not obligated to permanently monitor submitted or stored information or to search for evidences that indicate illegal activities.
        </p>

        <h3>Liability for Links</h3>
        <p>
          Our offer includes links to external third party websites. We have no influence on the contents of those websites, therefore we cannot guarantee for those contents. Providers or administrators of linked websites are always responsible for their own contents.
        </p>

        <h3>Copyright</h3>
        <p>
          Contents and compilations published on these websites by the providers are subject to German copyright laws. Reproduction, editing, distribution as well as the use of any kind outside the scope of the copyright law require a written permission of the author or originator.
        </p>
      </div>
    </div>
  );
}
