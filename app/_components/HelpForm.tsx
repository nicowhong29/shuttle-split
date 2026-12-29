"use client";

import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import {
  sendSupportEmail,
  type SupportEmailResult,
} from "../support/actions";

export default function HelpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SupportEmailResult | null>(null);

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    setIsSubmitting(true);

    const formData = new FormData();
    formData.set("name", name);
    formData.set("email", email);
    formData.set("topic", topic);
    formData.set("message", message);

    try {
      const result = await sendSupportEmail(formData);
      setFeedback(result);

      if (result.status === "success") {
        setName("");
        setEmail("");
        setTopic("");
        setMessage("");
      }
    } catch (error) {
      console.error("Could not submit support request.", error);
      setFeedback({
        status: "error",
        message:
          "We could not send your message. Check your connection and try again, or email us directly at support@shuttlesplit.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {feedback && (
        <div
          role={feedback.status === "error" ? "alert" : "status"}
          className={`mb-5 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
            feedback.status === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {feedback.status === "success" ? (
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
              aria-hidden="true"
            />
          )}
          <p>{feedback.message}</p>
        </div>
      )}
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
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (feedback) setFeedback(null);
            }}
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
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (feedback) setFeedback(null);
            }}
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
          value={topic}
          onChange={(event) => {
            setTopic(event.target.value);
            if (feedback) setFeedback(null);
          }}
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
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (feedback) setFeedback(null);
          }}
          required
        />
      </div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center">
        <button
          className="rounded-lg py-3 px-6 mb-4 md:mb-0 bg-primary flex items-center justify-center h-11 w-full md:w-auto md:order-2 cursor-pointer hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          <Send className="mr-2" color="#ffffff" aria-hidden="true" />
          <span className="font-bold mr-2 text-white">
            {isSubmitting ? "Sending..." : "Send Message"}
          </span>
        </button>
        <span className="flex justify-center text-sm md:order-1">
          Or email us directly at &nbsp;
          <span className="font-bold">support@shuttlesplit.com</span>
        </span>
      </div>
    </form>
  );
}
