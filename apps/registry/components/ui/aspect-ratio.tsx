"use client";

import * as React from "react";
import { AspectRatio as AspectRatioPrimitive } from "radix-ui";

import { withRef } from "@/lib/with-ref";

/** Conteneur à proportions fixes (photo d'identité 3:4, aperçu de PV A4). */
const AspectRatio = withRef(function AspectRatio(props: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />;
});

export { AspectRatio };
