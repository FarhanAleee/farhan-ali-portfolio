import { Github, Linkedin } from "lucide-react";
import { site } from "@/lib/data";

type SocialProfile = {
  href: string;
  label: string;
  Icon: typeof Github;
};

export default function SocialLinks({ className = "" }: { className?: string }) {
  const profiles: SocialProfile[] = [
    { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: site.github, label: "GitHub", Icon: Github },
  ].filter(profile => profile.href);

  if (profiles.length === 0) return null;

  return (
    <nav aria-label="Social profiles" className={className}>
      {profiles.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${label} profile`}
          title={label}
          className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/[0.03] text-mute transition duration-200 hover:-translate-y-0.5 hover:border-cy/60 hover:bg-cy/10 hover:text-cy hover:shadow-[0_0_22px_rgba(56,225,255,0.2)] focus-visible:border-cy"
        >
          <Icon size={18} strokeWidth={2} aria-hidden="true" />
          <span role="tooltip" className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-panel px-2 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}
