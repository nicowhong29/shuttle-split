import Footer from "@/app/_components/Footer";
import Header from "@/app/_components/Header";
import Loading from "@/app/loading";
import { Suspense } from "react";
import { hexclaveServerApp } from "@/app/hexclave/server";
import { redirect } from "next/navigation";

export default async function Layout({ children }: LayoutProps<"/">) {
  const user = await hexclaveServerApp.getUser();
  console.log(user);
  if (!user) {
    redirect("/");
  }
  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={<Loading />}>
        <Header />
      </Suspense>
      <div className="flex-1 flex px-6 my-6">{children}</div>
      <Footer />
    </div>
  );
}
