import { FiGithub, FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "@/utils/profile";

export default function Footer() {
  const links = [
    { label: "Email", href: `mailto:${profile.email}`, icon: FiMail },
    { label: "GitHub", href: profile.socials.github, icon: FiGithub },
    { label: "LinkedIn", href: profile.socials.linkedin, icon: FiLinkedin },
    { label: "Instagram", href: profile.socials.instagram, icon: FiInstagram }
  ];

  return (
    <footer className="mt-24 border-t border-line">
      <div className="page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-primary/80">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-5">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={label}
              className="text-primary transition-colors hover:text-secondary"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
