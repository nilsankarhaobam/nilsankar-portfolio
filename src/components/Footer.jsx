import Image from "next/image";
import Link from "next/link";
import { GitFork, BriefcaseBusiness, Mail } from "lucide-react";
import { laboratories } from "@/lib/laboratories";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Laboratories", href: "/labs" },
  { name: "About", href: "/about" },
  { name: "Experiments", href: "/experiments" },
  { name: "Research", href: "/research" },
];

const Footer = () => {
  return (
    <footer className="bg-base-200 border-t border-base-300 mt-auto">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo-main.png"
                alt="Nilsankar's Lab Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />

              <h2 className="text-lg font-bold">
                Nilsankar&apos;s Lab
              </h2>
            </Link>

            <p className="text-sm font-medium mb-3">
              Explore. Experiment. Discover.
            </p>

            <p className="text-sm opacity-70 leading-relaxed">
              An interactive space for scientific exploration,
              technology, research and practical learning.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">
              Navigation
            </h3>

            <ul className="space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="opacity-70 hover:opacity-100 hover:text-[#1683AE] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Laboratories */}
          <div>
            <h3 className="font-semibold mb-4">
              Laboratories
            </h3>

            <ul className="space-y-3 text-sm">
              {Object.values(laboratories).map((lab) => (
                <li key={lab.href}>
                  <Link
                    href={lab.href}
                    className="opacity-70 hover:opacity-100 hover:text-[#1683AE] transition-colors"
                  >
                    {lab.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Connected */}
          <div>
            <h3 className="font-semibold mb-4">
              Stay Connected
            </h3>

            <div className="flex items-center gap-3 mb-5">
              <span className="opacity-70">
                <GitFork size={22} />
              </span>

              <span className="opacity-70">
                <BriefcaseBusiness size={22} />
              </span>

              <span className="opacity-70">
                <Mail size={22} />
              </span>
            </div>

            <p className="text-sm italic opacity-60 leading-relaxed">
              &ldquo;The universe is under no obligation
              to make sense to you.&rdquo;
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-base-300 mt-10 pt-6">

          {/* Copyright and legal links */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-70">

            <p>
              © {new Date().getFullYear()} Nilsankar Singha.
              All rights reserved.
            </p>

            <div className="flex gap-5">
              <Link href="/privacy" className="hover:underline">
                Privacy Policy
              </Link>

              <Link href="/terms" className="hover:underline">
                Terms of Service
              </Link>
            </div>

          </div>

          {/* Parent initiative */}
          <p className="text-center text-xs opacity-50 mt-6">
            An initiative of A1B6 Research and Development
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
