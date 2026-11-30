import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — ListingReel",
  description: "The terms that govern your use of ListingReel.",
};

const LAST_UPDATED = "1 December 2026";
const CONTACT_EMAIL = "ashishranjaniitp@gmail.com";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-sm font-semibold">
            ListingReel
          </Link>
          <Link href="/login" className="text-sm text-gray-500 hover:text-gray-900">
            Log in
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight">Terms of Service</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>

        <div className="mt-8 space-y-8 text-[15px] leading-7 text-gray-700">
          <section>
            <p>
              These Terms of Service (&quot;Terms&quot;) govern your use of ListingReel at
              listing-reel.vercel.app (the &quot;Service&quot;). By creating an account or using the
              Service, you agree to these Terms. If you do not agree, do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">1. The Service</h2>
            <p className="mt-3">
              ListingReel generates short vertical videos from real estate listing details and photos
              you provide, using AI to write a script, produce a voiceover, and assemble the video.
              We may change, add, or remove features at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">2. Your account</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>You must be at least 18 years old and able to enter into a binding contract.</li>
              <li>
                You are responsible for keeping your login secure and for all activity under your
                account.
              </li>
              <li>You must provide accurate information and keep it up to date.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">3. Your content</h2>
            <p className="mt-3">
              You keep ownership of the listing details and photos you upload (&quot;Your Content&quot;)
              and of the videos generated from them. You grant us a limited licence to store, process,
              and transmit Your Content solely to provide the Service to you.
            </p>
            <p className="mt-3">You confirm that:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                you own or have permission to use all photos and information you upload, including
                permission from the property owner or listing broker where required;
              </li>
              <li>
                Your Content is accurate and not misleading, and complies with applicable real estate
                advertising rules; and
              </li>
              <li>Your Content does not infringe anyone&apos;s rights or break any law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">4. AI-generated output</h2>
            <p className="mt-3">
              Scripts, voiceovers, and videos are generated automatically and may contain errors.
              You are responsible for reviewing every video before you publish it, and for any claims
              it makes about a property. Do not rely on generated output as legal, financial, or
              professional advice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">5. Acceptable use</h2>
            <p className="mt-3">You agree not to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>use the Service for fraudulent, deceptive, discriminatory, or unlawful listings;</li>
              <li>upload content that is illegal, offensive, or that you do not have rights to;</li>
              <li>
                attempt to bypass plan limits, disrupt the Service, or access other users&apos; data;
                or
              </li>
              <li>resell or provide the Service to others without our written permission.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">6. Plans and payment</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                The Free plan includes a limited number of videos per month, as shown in your
                dashboard.
              </li>
              <li>
                The Pro plan is a paid upgrade at the price shown at checkout. Payments are processed
                by Razorpay and are subject to its terms.
              </li>
              <li>
                Payments are non-refundable except where required by law. If something went wrong
                with a payment, contact us and we will review it in good faith.
              </li>
              <li>We may change prices or plan limits in the future; changes will not affect payments already made.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">7. Termination</h2>
            <p className="mt-3">
              You may stop using the Service and ask us to delete your account at any time. We may
              suspend or close accounts that break these Terms or put the Service or other users at
              risk.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">8. Disclaimers</h2>
            <p className="mt-3">
              The Service is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of
              any kind, express or implied. We do not guarantee that the Service will be uninterrupted,
              error-free, or that generated videos will meet your needs.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">9. Limitation of liability</h2>
            <p className="mt-3">
              To the maximum extent permitted by law, ListingReel will not be liable for any indirect,
              incidental, or consequential damages, or for lost profits or data. Our total liability
              for any claim relating to the Service is limited to the amount you paid us in the 12
              months before the claim.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">10. Privacy</h2>
            <p className="mt-3">
              Our{" "}
              <Link href="/privacy" className="text-indigo-600 underline hover:text-indigo-800">
                Privacy Policy
              </Link>{" "}
              explains how we collect and use your information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">11. Changes to these Terms</h2>
            <p className="mt-3">
              We may update these Terms from time to time. The &quot;Last updated&quot; date above shows
              when they last changed. Continuing to use the Service after a change means you accept
              the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">12. Governing law</h2>
            <p className="mt-3">
              These Terms are governed by the laws of India, and the courts of India have exclusive
              jurisdiction over any dispute arising from them.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">13. Contact</h2>
            <p className="mt-3">
              Questions about these Terms:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-600 underline hover:text-indigo-800">
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
