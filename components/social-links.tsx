import { BrandIcon } from "@/components/icons/brand-icon";
import { socials as allSocials, type SocialLink } from "@/content/site";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  links?: SocialLink[];
  tone?: "light" | "deep";
  size?: "sm" | "md";
  /** Show the network name next to each icon. */
  showLabels?: boolean;
  className?: string;
}

export function SocialLinks({
  links = allSocials,
  tone = "light",
  size = "md",
  showLabels = false,
  className,
}: SocialLinksProps) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-1", className)}>
      {links.map((link) => (
        <li key={link.name}>
          <a
            aria-label={
              showLabels ? undefined : `${link.name} (opens in a new tab)`
            }
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
              showLabels && "px-3",
              tone === "deep"
                ? "text-deep-foreground hover:bg-deep-raised hover:text-deep-accent focus-visible:outline-deep-accent"
                : "text-foreground hover:bg-accent hover:text-brand focus-visible:outline-ring"
            )}
            href={link.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            <BrandIcon
              className={size === "sm" ? "size-4" : "size-5"}
              name={link.icon}
            />
            {showLabels ? (
              <span className="font-medium text-sm">
                {link.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
