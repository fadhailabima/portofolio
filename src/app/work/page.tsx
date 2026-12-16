import { siteIcons, siteManifest } from "@/constants/metadata";
import Work from "@/features/Work";

export const metadata = {
  metadataBase: new URL("https://fadhailbima.com"),
  title: "Work | Fadhail Athaillah Bima",
  description:
    "Selected work by Fadhail Athaillah Bima: production platforms, backend services, and system operations across logistics, HR, and recruitment products.",
  keywords: ["Fadhail Athaillah Bima", "Case Studies", "Backend Engineering", "System Engineer", "Golang", "Laravel"],
  openGraph: {
    title: "Work | Fadhail Athaillah Bima",
    description: "Production platforms, backend services, and system operations built and run by Fadhail Athaillah Bima.",
    url: "https://fadhailbima.com/work",
    siteName: "Fadhail Athaillah Bima Portfolio",
    locale: "en_US",
    type: "website"
  },
  icons: siteIcons,
  manifest: siteManifest
};

const WorkPage = () => <Work />;

export default WorkPage;
