import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — ListingReel",
  description: "How ListingReel collects, uses, and protects your data.",
};

const LAST_UPDATED = "1 December 2026";
const CONTACT_EMAIL = "ashishranjaniitp@gmail.com";

export default function PrivacyPage() {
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
        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>

        <div className="mt-8 space-y-8 text-[15px] leading-7 text-gray-700">
          <section>
            <p>
              ListingReel (&quot;we&quot;, &quot;us&quot;) turns real estate listing details and photos into
              short vertical videos. This policy explains what information we collect when you use
              listing-reel.vercel.app, how we use it, and the choices you have.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Information we collect</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Account information.</strong> Your email address and, if you sign in with Google,
                your name and profile picture as provided by Google. We do not receive your Google
                password.
              </li>
              <li>
                <strong>Listing content.</strong> The listing details (address, price, description, etc.)
                and photos you upload, and the scripts, voiceovers, and videos generated from them.
              </li>
              <li>
                <strong>Billing information.</strong> If you upgrade, payments are processed by Razorpay.
                We store your plan and payment status, but never your full card or bank details.
              </li>
              <li>
                <strong>Usage data.</strong> Basic records such as how many videos you have generated, used
                to enforce plan limits.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">How we use your information</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>To create and secure your account and sign you in.</li>
              <li>To generate, store, and deliver your listing videos.</li>
              <li>To process payments and manage your subscription.</li>
              <li>To respond to support requests and keep the service running reliably.</li>
            </ul>
            <p className="mt-3">
              We do not sell your personal information, and we do not use your content to train AI
              models.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Google user data</h2>
            <p className="mt-3">
              When you choose &quot;Sign in with Google&quot;, we request only your basic profile and email
              address, and use them solely to create and identify your ListingReel account. We do not
              access any other Google data. Our use of information received from Google APIs adheres to
              the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className="text-indigo-600 underline hover:text-indigo-800"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Service providers</h2>
            <p className="mt-3">
              We share data only with the providers needed to run ListingReel, and only for that
              purpose:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Supabase — authentication, database, and file storage.</li>
              <li>Groq — generating video scripts from your listing details.</li>
              <li>ElevenLabs — generating voiceover audio from scripts.</li>
              <li>Razorpay — payment processing.</li>
              <li>Vercel and Render — hosting the website and API.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Data retention and deletion</h2>
            <p className="mt-3">
              We keep your account and content for as long as your account is active. You can ask us to
              delete your account and all associated listings and videos at any time by emailing us; we
              will do so within 30 days, except where we must keep limited records (such as payment
              records) by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Security</h2>
            <p className="mt-3">
              Data is transmitted over HTTPS and access to your content is restricted to your account.
              No system is perfectly secure, but we take reasonable measures to protect your
              information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Changes to this policy</h2>
            <p className="mt-3">
              We may update this policy from time to time. The &quot;Last updated&quot; date above shows when
              it last changed.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
            <p className="mt-3">
              Questions or deletion requests:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-600 underline hover:text-indigo-800">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-3">
              See also our{" "}
              <Link href="/terms" className="text-indigo-600 underline hover:text-indigo-800">
                Terms of Service
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
