import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Terms = () => (
  <div className="min-h-screen bg-background text-foreground">
    <div className="max-w-3xl mx-auto px-6 py-20 md:py-32">
      <Link to="/" className="inline-flex items-center gap-2 text-primary text-sm mb-12 hover:underline">
        <ArrowLeft size={14} /> Back to Home
      </Link>

      <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
      <p className="text-muted-foreground text-sm mb-16">Last Updated: 7th April 2026</p>

      <div className="prose prose-invert prose-sm max-w-none space-y-10 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">1. Introduction</h2>
          <p>This website is owned and operated by <strong className="text-foreground">CA Samvad</strong>, a Chartered Accountant firm based in New Delhi, India. These Terms govern your use of our website and services.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">2. Services</h2>
          <p>CA Samvad provides professional services including but not limited to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Income Tax Filing</li>
            <li>GST Registration & Filing</li>
            <li>Audit & Assurance</li>
            <li>Company Incorporation</li>
            <li>Financial Advisory & Compliance Services</li>
          </ul>
          <p className="mt-2">All services are subject to applicable laws and professional standards.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">3. Use of Website</h2>
          <p>You agree to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Use this website only for lawful purposes</li>
            <li>Not misuse or attempt to disrupt the website</li>
            <li>Not copy, reproduce, or exploit content without permission</li>
          </ul>
          <p className="mt-2">Unauthorized use may result in legal action.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">4. Professional Disclaimer</h2>
          <p>The information provided on this website is for general informational purposes only and should not be considered as professional or legal advice. For specific advice, please contact us directly.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">5. Client Relationship</h2>
          <p>Using this website or contacting us does not automatically create a client–consultant relationship. Such a relationship is only established after formal engagement and agreement.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">6. Intellectual Property</h2>
          <p>All content on this website, including text, design, logos, and graphics, is the property of <strong className="text-foreground">CA Samvad</strong> and is protected under applicable intellectual property laws.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">7. Limitation of Liability</h2>
          <p>CA Samvad shall not be held liable for:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Any direct or indirect damages arising from website use</li>
            <li>Errors or omissions in content</li>
            <li>Reliance on information provided on the website</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">8. Third-Party Links</h2>
          <p>Our website may contain links to third-party websites. We are not responsible for their content or privacy practices.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">9. Privacy</h2>
          <p>Your use of this website is also governed by our Privacy Policy. We are committed to protecting your data and maintaining confidentiality.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">10. Changes to Terms</h2>
          <p>We reserve the right to update or modify these Terms at any time without prior notice. Continued use of the website constitutes acceptance of updated Terms.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">11. Governing Law</h2>
          <p>These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes shall be subject to the jurisdiction of courts in New Delhi.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">12. Contact Information</h2>
          <p>For any questions regarding these Terms, please contact:</p>
          <div className="mt-3">
            <p><strong className="text-foreground">CA Samvad</strong></p>
            <p>78 F/F, Basant Nagar, Vasant Vihar, New Delhi — 110057</p>
            <p>📞 <a href="tel:+919138576821" className="text-primary hover:underline">+91-9138576821</a></p>
            <p>📧 <a href="mailto:infoggn@casamvad.com" className="text-primary hover:underline">infoggn@casamvad.com</a></p>
          </div>
        </section>

        <p className="border-t border-border pt-8 text-xs">
          By using this website, you acknowledge that you have read, understood, and agreed to these Terms and Conditions.
        </p>
      </div>
    </div>
  </div>
);

export default Terms;
