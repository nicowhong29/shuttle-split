import BackButton from "@/app/_components/BackButton";
import NewSessionFormClient from "@/app/_components/NewSessionFormClient";
import { hexclaveServerApp } from "@/app/hexclave/server";
import { redirect } from "next/navigation";

export default async function AddSession() {
  const user = await hexclaveServerApp.getUser();
  if (!user) {
    redirect("/auth?tab=login");
  }

  const hostName = user.displayName?.trim() || "Host";

  return (
    <section className="md:mx-auto flex-1 max-w-full md:max-w-4/5 mb-6">
      <BackButton title="Back to Dashboard" link="/dashboard" />

      <div className="mb-6 rounded-2xl border border-pale-dark bg-white px-5 py-5 shadow-sm md:px-7">
        <h1 className="text-3xl font-bold text-dark md:text-4xl">
          New session
        </h1>
        <p className="mt-2 text-sm text-primary-gray md:text-base">
          Configure court hire, shuttlecock consumption, and attendance
        </p>
      </div>

      <NewSessionFormClient hostName={hostName} />
    </section>
  );
}
