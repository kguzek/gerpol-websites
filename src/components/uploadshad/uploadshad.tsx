import React from "react";

import { cn } from "@/lib/utils";

export function UploadShad({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        "mr-10 flex w-full flex-col items-center justify-center gap-10",
        className,
      )}
    >
      {children}
    </div>
  );
}
