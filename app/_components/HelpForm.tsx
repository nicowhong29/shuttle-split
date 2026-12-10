"use client";
import { Send } from "lucide-react";
import { sendSupportEmail } from "../support/actions";

export default function HelpForm() {
  return (
    <form action={sendSupportEmail}>
      <div className="flex flex-col md:flex-row items-center md:gap-4">
        <div className="flex flex-col mb-4 w-full">
          <label className="font-semibold text-sm mb-1" htmlFor="name">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            className="p-2 pl-4 border border-gray-300 rounded-lg w-full"
            type="text"
            id="name"
            placeholder="Your full name"
            name="name"
            required
          />
        </div>
        <div className="flex flex-col mb-4 w-full">
          <label className="font-semibold text-sm mb-1" htmlFor="email">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            className="p-2 pl-4 border border-gray-300 rounded-lg w-full"
            type="email"
            id="email"
            placeholder="you@example.com"
            name="email"
            required
          />
        </div>
      </div>
      <div className="flex flex-col mb-4">
        <label className="font-semibold text-sm mb-1" htmlFor="topic">
          Topic/ Subject
        </label>
        <input
          className="p-2 pl-4 border border-gray-300 rounded-lg w-full"
          type="text"
          id="topic"
          placeholder="e.g. Question about shuttlecock split"
          name="topic"
        />
      </div>
      <div className="flex flex-col mb-8">
        <label className="font-semibold text-sm mb-1" htmlFor="message">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          className="p-2 pl-4 border border-gray-300 rounded-lg w-full"
          id="message"
          placeholder="How can we help?"
          rows={5}
          name="message"
          required
        />
      </div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center">
        <button
          className="rounded-lg py-3 px-6 mb-4 md:mb-0 bg-primary flex items-center justify-center h-11 w-full md:w-auto md:order-2 cursor-pointer hover:bg-primary-dark"
          type="submit"
        >
          <Send className="mr-2" color="#ffffff" />
          <span className="font-bold mr-2 text-white">Send Message</span>
        </button>
        <span className="flex justify-center text-sm md:order-1">
          Or email us directly at &nbsp;
          <span className="font-bold">support@shuttlesplit.com</span>
        </span>
      </div>
    </form>
  );
}
