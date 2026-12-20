import type { Service } from "@/lib/types";
import { SiteImage } from "@/components/ui/site-image";

export function ServiceCard({
  service: { image, label },
  priority,
}: {
  service: Service;
  priority: boolean;
}) {
  return (
    <a href="#contact" title={label} className="w-full max-w-[420px]">
      <SiteImage
        src={image}
        alt={label}
        className="rounded-t-sm"
        priority={priority}
        sizes="(max-width: 470px) 100vw, 420px"
      />
      <p className="bg-accent text-secondary line-clamp-2 rounded-b-sm px-2 py-1 text-center text-sm font-light">
        {label}
      </p>
    </a>
  );
}
