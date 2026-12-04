import Footer from "@/app/_components/Footer";
import Header from "@/app/_components/Header";
import { Suspense } from "react";
import Loading from "../loading";
import { Toaster } from "sonner";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={<Loading />}>
        <Header />
      </Suspense>
      <Toaster position="top-center" richColors />
      <div className="flex-1 flex items-center justify-center px-6 my-6">
        {children}
      </div>
      <Footer />
    </div>
  );
}
