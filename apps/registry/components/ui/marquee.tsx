import * as React from "react";

import { cn } from "@/lib/utils";

/** Défilement continu (bandeau d'annonces). Se met en pause au survol et respecte « réduire les animations ». */
function Marquee({
  className,
  children,
  duration = 30,
  reverse,
  pauseOnHover = true,
  ...props
}: React.ComponentProps<"div"> & { duration?: number; reverse?: boolean; pauseOnHover?: boolean }) {
  return (
    <div
      data-slot="marquee"
      className={cn("group/marquee flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]", className)}
      {...props}
    >
      <style>{"@keyframes delibera-marquee{from{transform:translateX(0)}to{transform:translateX(-100%)}}"}</style>
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1 || undefined}
          className={cn("flex shrink-0 items-center gap-8 pr-8 motion-reduce:[animation:none]", pauseOnHover && "group-hover/marquee:[animation-play-state:paused]")}
          style={{ animation: `delibera-marquee ${duration}s linear infinite`, animationDirection: reverse ? "reverse" : "normal" }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export { Marquee };
