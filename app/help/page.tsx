"use client";

import { ChevronDown, Mail } from "lucide-react";
import HelpForm from "../_components/HelpForm";

export default function Help() {
  return (
    <div className="mx-auto flex-1 max-w-full md:max-w-7/12">
      <div className="flex flex-col items-center justify-center mb-10">
        <h1 className="text-3xl md:text-5xl mb-4 font-bold">Help & Support</h1>
        <p className="text-sm text-center md:text-base">
          Quick answers for managing sessions, shuttlecock splits, and receipts.
        </p>
      </div>
      <div className="mb-6">
        <h2 className="font-bold text-xl mb-2">Frequently Asked Questions</h2>
        <div className="border border-gray-300 rounded-t-xl bg-white p-4 md:py-5 md:px-6">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
              <span className="font-bold text-sm md:text-base">
                How is the per-player cost calculated?
              </span>
              <span className="transition-transform group-open:rotate-180">
                <ChevronDown />
              </span>
            </summary>
            <p className="mt-2 text-sm text-neutral-600 mb-3">
              ShuttleSplit divides the total session expense equally across all
              participating players using this formula:
            </p>
            <div className="flex items-center border border-gray-300 bg-pale p-4 md:p-3 rounded-lg">
              <span className="text-primary-dark font-bold text-xs">
                (Court Fee + (Shuttlecocks Used × Tube Price ÷ 12)) ÷ Total
                Players
              </span>
            </div>
          </details>
        </div>
        <div className="border-b border-x border-gray-300 bg-white p-4 md:py-5 md:px-6">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
              <span className="font-bold text-sm md:text-base">
                How do I add guest players to a session?
              </span>
              <span className="transition-transform group-open:rotate-180">
                <ChevronDown />
              </span>
            </summary>
            <p className="mt-2 text-sm text-neutral-600 mb-3">
              In New Session Setup, go to the Players section and click Add
              Guest Player. Enter the guest&#39;s name and, optionally, their
              contact or WhatsApp number, then click Add to Session. Repeat
              these steps for each guest; all added players are included in the
              session cost split.
            </p>
          </details>
        </div>
        <div className="border-b border-x border-gray-300 bg-white p-4 md:py-5 md:px-6">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
              <span className="font-bold text-sm md:text-base">
                Can players view their receipt without an account?
              </span>
              <span className="transition-transform group-open:rotate-180">
                <ChevronDown />
              </span>
            </summary>
            <p className="mt-2 text-sm text-neutral-600 mb-3">
              Yes, the public payment link opens a clean receipt view with no
              login required, showing the itemized court and shuttlecock
              breakdown plus your payment details.
            </p>
          </details>
        </div>
        <div className="border-b border-x rounded-b-xl border-gray-300 bg-white p-4 md:py-5 md:px-6">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
              <span className="font-bold text-sm md:text-base">
                How can I share a session summary?
              </span>
              <span className="transition-transform group-open:rotate-180">
                <ChevronDown />
              </span>
            </summary>
            <p className="mt-2 text-sm text-neutral-600 mb-3">
              On the session page, review or edit the message in Outgoing
              Preview, then select Copy Summary and share it with any messaging
              app. If copying isn&#39;t available on your device, select and
              copy the text manually. WhatsApp is optional. You can also
              download the receipt to share.
            </p>
          </details>
        </div>
      </div>
      <h2 className="font-bold text-xl mb-2">Contact Support</h2>
      <div className="border border-gray-300 rounded-xl bg-white py-5 px-4 md:px-6">
        <div className="flex flex-column md:flex-row items-center md:mb-6 md:justify-between md:pb-4 md:border-b md:border-gray-300">
          <p className="mb-2 md:mb-0 text-sm">
            Reach out to our team and we&#39;ll get back to you before your next
            match.
          </p>
          <div className="flex items-center mb-6 md:mb-0">
            <Mail className="mr-2" />
            <span>support@shuttlesplit.com</span>
          </div>
        </div>
        <HelpForm />
      </div>
    </div>
  );
}
