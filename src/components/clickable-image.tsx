import type { ComponentProps } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SiteImage } from "@/components/ui/site-image";

export function ClickableImage({
  src,
  alt,
  className = "cursor-pointer rounded-md",
  ...props
}: {
  className?: string;
} & ComponentProps<typeof SiteImage>) {
  return (
    <Dialog>
      <DialogTrigger>
        <SiteImage
          src={src}
          alt={alt}
          className={className}
          sizes="(max-width: 1023px) 100vw, 448px"
          {...props}
        />
      </DialogTrigger>
      <DialogContent className="md:max-w-fit">
        <DialogTitle>{alt}</DialogTitle>
        <DialogDescription className="grid place-items-center">
          <SiteImage src={src} alt={alt} className="rounded-md" sizes="100vw" />
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
