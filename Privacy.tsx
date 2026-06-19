import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Privacy = () => (
  <div className="min-h-screen bg-background text-foreground">
    <div className="max-w-3xl mx-auto px-6 py-20 md:py-32">
      <Link to="/" className="inline-flex items-center gap-2 text-primary text-sm mb-12 hover:underline">
        <ArrowLeft size={14} /> Back to Home
      </Link>

      <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-muted-foreground text-sm mb-16">Last Updated: 8th April 2026</p>

      <div className="prose prose-sm max-w-none space-y-10 text-muted-foreground leading-relaxed">
        <p>
          At <strong className="text-foreground">CA Samvad</strong>, we are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website https://casamvad.com.
        </p>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">1. Information We Collect</h2>
          <p className="font-medium text-foreground mt-4 mb-2">a) Personal Information</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Full Name</li>
            <li>Phone Number</li>
            <li>Email Address</li>
            <li>Any details you submit via contact forms</li>
          </ul>
          <p className="font-medium text-foreground mt-4 mb-2">b) Non-Personal Information</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>IP address</li>
            <li>Browser type</li>
            <li>Device information</li>
            <li>Pages visited on our website</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">2. How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Respond to your queries and provide services</li>
            <li>Contact you regarding consultations or services</li>
            <li>Improve our website and user experience</li>
            <li>Send updates or important information (if applicable)</li>
          </ul>
          <p className="mt-2">We do not sell or rent your personal data to third parties.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">3. Data Protection</h2>
          <p>We implement appropriate security measures to protect your personal data from unauthorized access, misuse, or disclosure.</p>
          <p className="mt-2">However, no method of transmission over the internet is 100% secure.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">4. Cookies</h2>
          <p>Our website may use cookies to enhance user experience and analyze website traffic.</p>
          <p className="mt-2">You can choose to disable cookies through your browser settings.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">5. Third-Party Services</h2>
          <p>We may use third-party tools (such as analytics or communication tools) that may collect limited data in accordance with their own privacy policies.</p>
          <p className="mt-2">We are not responsible for third-party privacy practices.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">6. Confidentiality</h2>
          <p>As a Chartered Accountant firm, we maintain strict confidentiality of all client information in accordance with professional and legal standards.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">7. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Request access to your data</li>
            <li>Request correction of your data</li>
            <li>Request deletion of your data</li>
          </ul>
          <p className="mt-2">To exercise these rights, contact us using the details below.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">8. Updates to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-foreground font-semibold mb-3">9. Contact Us</h2>
          <p>If you have any questions regarding this Privacy Policy, please contact:</p>
          <div className="mt-3">
            <p><strong className="text-foreground">CA Samvad</strong></p>
            <p>78 F/F, Basant Nagar, Vasant Vihar, New Delhi — 110057</p>
            <p>📞 <a href="tel:+919138576821" className="text-primary hover:underline">+91-9138576821</a></p>
            <p>📧 <a href="mailto:infoggn@casamvad.com" className="text-primary hover:underline">infoggn@casamvad.com</a></p>
          </div>
        </section>

        <p className="border-t border-border pt-8 text-xs">
          By using this website, you acknowledge that you have read, understood, and agreed to this Privacy Policy.
        </p>
      </div>
    </div>
  </div>
);

export default Privacy;
