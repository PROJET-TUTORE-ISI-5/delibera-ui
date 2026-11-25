"use client";

import * as React from "react";
import EasyCrop, { type Area } from "react-easy-crop";
import { ZoomInIcon, ZoomOutIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";

/** Recadrage d'image (photo de profil, photo d'identité). Renvoie la zone recadrée en pixels. */
function Cropper({
  image,
  aspect = 1,
  shape = "round",
  onCropComplete,
  className,
}: {
  image: string;
  aspect?: number;
  shape?: "round" | "rect";
  onCropComplete?: (area: Area) => void;
  className?: string;
}) {
  const [crop, setCrop] = React.useState({ x: 0, y: 0 });
  const [zoom, setZoom] = React.useState(1);
  return (
    <div data-slot="cropper" className={cn("space-y-3", className)}>
      <div className="relative h-64 overflow-hidden rounded-(--radius-card) bg-fg-primary/90">
        <EasyCrop
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          cropShape={shape}
          showGrid={false}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={(_, px) => onCropComplete?.(px)}
        />
      </div>
      <div className="flex items-center gap-3">
        <ZoomOutIcon className="size-4 text-fg-tertiary" />
        <Slider min={1} max={3} step={0.05} value={[zoom]} onValueChange={([z]) => setZoom(z)} aria-label="Zoom" />
        <ZoomInIcon className="size-4 text-fg-tertiary" />
      </div>
    </div>
  );
}

/** Découpe l'image selon la zone et renvoie un Blob (JPEG). */
async function getCroppedImage(src: string, area: Area, type = "image/jpeg"): Promise<Blob | null> {
  const img = await new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.crossOrigin = "anonymous";
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
  const canvas = document.createElement("canvas");
  canvas.width = area.width;
  canvas.height = area.height;
  canvas.getContext("2d")?.drawImage(img, area.x, area.y, area.width, area.height, 0, 0, area.width, area.height);
  return new Promise((res) => canvas.toBlob(res, type, 0.92));
}

export { Cropper, getCroppedImage, type Area as CropArea };
