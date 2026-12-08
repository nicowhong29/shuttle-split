import { Mail, Send } from "lucide-react";

export default function Help() {
  return (
    <div className="mx-auto">
      <div className="flex flex-col items-center justify-center mb-10">
        <h1 className="text-3xl mb-4 font-bold">Help & Support</h1>
        <p className="text-sm text-center md:text-base">
          Quick answers for managing sessions, shuttlecock splits, and receipts.
        </p>
      </div>
      <h2 className="font-bold text-xl">Frequently Asked Questions</h2>
      <div></div>
      <h2 className="font-bold text-xl mb-2">Contact Support</h2>
      <div className="border border-gray-300 rounded-xl bg-white py-5 px-4">
        <p className="mb-2 text-sm">
          Reach out to our team and we&#39;ll get back to you before your next
          match.
        </p>
        <div className="flex items-center mb-6">
          <Mail className="mr-2" />
          <span>my email</span>
        </div>
        <form action="">
          <div className="flex flex-col mb-3">
            <label className="font-semibold text-sm mb-1" htmlFor="name">
              Name
            </label>
            <input
              className="p-2 border border-gray-300 rounded-lg w-full"
              type="text"
              id="name"
              placeholder="Your full name"
            />
          </div>
          <div className="flex flex-col mb-3">
            <label className="font-semibold text-sm mb-1" htmlFor="email">
              Email
            </label>
            <input
              className="p-2 border border-gray-300 rounded-lg w-full"
              type="email"
              id="email"
              placeholder="you@example.com"
            />
          </div>
          <div className="flex flex-col mb-3">
            <label htmlFor="subject">Topic/ Subject</label>
            <input
              className="p-2 border border-gray-300 rounded-lg w-full"
              type="text"
              id="subject"
              placeholder="e.g. Question about shuttlecock split"
            />
          </div>
          <div className="flex flex-col mb-8">
            <label htmlFor="message">Message</label>
            <textarea
              className="p-2 border border-gray-300 rounded-lg w-full"
              id="message"
              placeholder="How can we help?"
              rows={5}
            />
          </div>
          <button
            className="rounded-lg py-3 mb-4 bg-primary flex items-center justify-center h-11 w-full cursor-pointer hover:bg-primary-dark"
            type="submit"
          >
            <Send className="mr-2" color="#ffffff" />
            <span className="font-bold mr-2 text-white">Send Message</span>
          </button>
          <span className="flex justify-center text-sm">
            Or email us directly at &nbsp;
            <span className="font-bold">my email</span>
          </span>
        </form>
      </div>
    </div>
  );
}
