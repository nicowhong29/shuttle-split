import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import Features, { FeaturesProps } from "@/app/_components/Features";
import HomeCard from "@/app/_components/HomeCard";
import Highlights, { HighlightsProps } from "@/app/_components/Highlights";
import { Calculator, ChartPie, Share2, Shuttlecock } from "lucide-react";
import { hexclaveServerApp } from "@/app/hexclave/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Loading from "./loading";
import ShuttleIcon from "@/public/icons/surfing shuttle logo.svg";
import Image from "next/image";

const features: FeaturesProps[] = [
  {
    icon: <Shuttlecock size={22} />,
    text: "Court Fee Calculator",
  },
  { icon: <Share2 size={22} />, text: "Auto Summary to Share" },
];

const highlights: HighlightsProps[] = [
  {
    icon: <Calculator />,
    title: "Dynamic Court Ledger",
    description:
      "Automatic hourly rate calculation with split costs across doubles, singles, and subbed- in players.",
    leftInfo: "Court booking + Shuttles",
    rightInfo: "Zero dispute",
  },
  {
    icon: <ChartPie />,
    title: "Shuttle Tally Counter",
    description:
      "Log feather and nylon shuttle tubes used mid-session. Automatically divided among active players only.",
    leftInfo: "Tubes logged live",
    rightInfo: "Pay-as-you-play",
  },
  {
    icon: <Share2 />,
    title: "Shareable Match Summary",
    description:
      "Automatically creates an editable message with the session total, each player's share, and the player list—ready to copy and share.",
    leftInfo: "Editable summary",
    rightInfo: "Copy & share",
  },
];

export default async function Home() {
  const user = await hexclaveServerApp.getUser();

  if (user) {
    redirect("/dashboard");
  }
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Header />
      </Suspense>
      <section className="px-6 md:px-0 md:mx-auto pt-10 flex-1 max-w-5xl mb-10">
        <div className="flex items-center mb-6 justify-center">
          <span className="flex items-center justify-center mr-2">
            <Image
              src={ShuttleIcon}
              alt="Shuttle Icon"
              width={80}
              height={80}
            />
          </span>
          <h1 className="font-bold text-4xl md:text-5xl">
            Shuttle<span className="text-primary">Split</span>
          </h1>
        </div>
        <h2 className="font-bold text-4xl md:text-5xl text-center mb-3">
          Match day costs,{" "}
          <span className="font-bold text-primary underline">
            perfectly <br className="md:block hidden" />
            divided
          </span>
          .
        </h2>
        <p className="mb-6 text-center">
          Split court fees, track shuttles, and settle up with your squad in
          seconds. <br /> Zero awkward math after match point.
        </p>
        <div className="flex items-center justify-center flex-col md:flex-row gap-3 pb-10 w-full">
          {features.map((feature, index) => (
            <Features key={index} icon={feature.icon} text={feature.text} />
          ))}
        </div>
        <div className="mb-10 md:mb-16 flex justify-center">
          <HomeCard />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:px-6">
          {highlights.map((highlight, index) => (
            <Highlights
              key={index}
              icon={highlight.icon}
              title={highlight.title}
              description={highlight.description}
              leftInfo={highlight.leftInfo}
              rightInfo={highlight.rightInfo}
            />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
