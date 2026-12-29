import { Copyright } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-pale">
      <div className="mx-auto max-w-4/5 flex flex-col md:flex-row items-center justify-between py-6 md:py-4 px-4 md:h-16">
        <div className="flex items-center justify-center md:justify-start order-2 md:order-1">
          <Copyright className="mr-2" size={12} />
          <span className="text-sm">
            {year} ShuttleSplit. All rights reserved.
          </span>
        </div>
        <Link
          className="font-bold text-sm text-primary-dark order-1 md:order-2 mb-2 md:mb-0"
          href="/help"
        >
          Help & Support
        </Link>
      </div>
    </footer>
  );
}
