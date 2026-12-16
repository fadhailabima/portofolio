import { siteIcons, siteManifest } from "@/constants/metadata";
import type { FC } from "react";
import Home from "@/features/Home";

export const metadata = {
  metadataBase: new URL("https://fadhailbima.com"),
  title: "Fadhail Athaillah Bima",
  description:
    "Fadhail Athaillah Bima is a Software & System Engineer who builds robust, scalable backend services and APIs and keeps them running in production.",
  keywords: [
    "Fadhail Athaillah Bima",
    "Backend Developer",
    "Node.js Developer",
    "Express.js",
    "API Developer",
    "Software Engineer",
    "System Engineer",
    "Golang Developer"
  ],
  authors: [{ name: "Fadhail Athaillah Bima" }],
  creator: "Fadhail Athaillah Bima",
  openGraph: {
    title: "Fadhail Athaillah Bima - Software & System Engineer",
    description:
      "Fadhail Athaillah Bima is a Software & System Engineer who builds scalable backend services and keeps them running in production.",
    url: "https://fadhailbima.com",
    siteName: "Fadhail Athaillah Bima Portfolio",
    locale: "en_US",
    type: "website"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: siteIcons,
  manifest: siteManifest
};

const Homepage: FC = () => {
  return <Home />;
};

export default Homepage;
