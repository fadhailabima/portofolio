import { siteIcons, siteManifest } from "@/constants/metadata";
import About from "@/features/About";

export const metadata = {
  metadataBase: new URL("https://fadhailbima.com"),
  title: "About | Fadhail Athaillah Bima",
  description:
    "About Fadhail Athaillah Bima | Hello! My real name is Fadhail Athaillah Bima, a Computer Science graduate and System Engineer experienced in backend development, API design, deployments, and Kubernetes.",
  keywords: [
    "About Fadhail Athaillah Bima",
    "Backend Developer",
    "Informatics Engineering",
    "API Development",
    "Database Management",
    "Server Development",
    "System Engineer",
    "Kubernetes"
  ],
  openGraph: {
    title: "About | Fadhail Athaillah Bima",
    description:
      "Learn more about Fadhail Athaillah Bima, a System Engineer with a background in backend development and API design.",
    url: "https://fadhailbima.com/about",
    siteName: "Fadhail Athaillah Bima Portfolio",
    locale: "en_US",
    type: "website"
  },
  icons: siteIcons,
  manifest: siteManifest
};

const AboutPage = () => {
  return <About />;
};

export default AboutPage;
