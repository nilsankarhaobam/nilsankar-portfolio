import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


    
export const metadata = {
      metadataBase: new URL("https://nilsankar.vercel.app"),

      title: "Nilsankar's Lab | Explore. Experiment. Discover.",

      description:
        "An interactive digital laboratory for exploring science, engineering, technology, mathematics, business and artificial intelligence through experiments, simulations and practical learning.",

      applicationName: "Nilsankar's Lab",

      authors: [
        {
          name: "Nilsankar Singha",
          url: "https://nilsankar.vercel.app/",
        },
      ],

      creator: "Nilsankar Singha",

      publisher: "A1B6 Research and Development",

      keywords: [
        "Nilsankar's Lab",
        "A1B6 Research and Development",
        "Interactive Learning",
        "Virtual Laboratory",
        "Electronics",
        "Programming",
        "Mathematics",
        "Physics",
        "Business",
        "Artificial Intelligence",
        "Data Science",
        "Research",
        "Engineering",
        "Simulation",
        "Innovation",
      ],

      robots: {
        index: true,
        follow: true,
      },

      openGraph: {
        title: "Nilsankar's Lab",

        description:
          "Explore science, engineering, mathematics, technology, business and artificial intelligence through interactive experiments, simulations and practical learning.",

        url: "https://nilsankar.vercel.app/",

        siteName: "Nilsankar's Lab",

        images: [
          {
            url: "/images/Banner.png",
            alt: "Nilsankar's Lab - Beyond Theory. Learn by Doing.",
          },
        ],

        locale: "en_IN",

        type: "website",
      },

      twitter: {
        card: "summary_large_image",

        title: "Nilsankar's Lab",

        description:
          "Explore science, engineering, mathematics, technology, business and artificial intelligence through interactive experiments, simulations and practical learning.",

        images: ["/images/Banner.png"],
      },

      other: {
        "date": "2026-12-08T22:00:00+05:30",
        "DC.date.issued": "2026-12-08T17:05:00+05:30",
      },
    };



export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">

        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}
