import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import HomeCard from "@/app/_components/HomeCard";
import Highlights, { HighlightsProps } from "@/app/_components/Highlights";
import { Calculator, ChartPie, Share2 } from "lucide-react";
import { hexclaveServerApp } from "@/app/hexclave/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Loading from "./loading";

const highlights: HighlightsProps[] = [
  {
    icon: <Calculator />,
    title: "Court Fee Split",
    description:
      "Automatic court and shuttle costs split across active players, including guests and substitutes.",
    leftInfo: "Court + shuttle costs",
    rightInfo: "Zero dispute",
  },
  {
    icon: <ChartPie />,
    title: "Shuttle Tally Counter",
    description:
      "Log feather and nylon shuttle tubes used mid-session. Automatically divided among active players only.",
    leftInfo: "Tube costs included",
    rightInfo: "Payment status per player",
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
        <h1 className="font-bold text-4xl md:text-5xl text-center mb-4 md:mb-5">
          Match day costs,{" "}
          <span className="font-bold text-primary underline">
            clearly <br className="md:block hidden" />
            split
          </span>
          .
        </h1>
        <p className="mb-7 md:mb-8 text-center">
          Split court fees, track shuttles, and settle up with your squad in
          seconds. <br /> Zero awkward math after match point.
        </p>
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
