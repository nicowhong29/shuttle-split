import Footer from "@/app/_components/Footer";
import Header from "@/app/_components/Header";
import Loading from "@/app/loading";
import { Suspense } from "react";

export default async function Layout({ children }: LayoutProps<"/">) {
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
