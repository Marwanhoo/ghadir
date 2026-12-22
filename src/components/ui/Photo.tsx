import Image from "next/image";
import { photos, type PhotoId } from "@/content/photos";
import { cn } from "@/lib/utils";

type Props = {
  id: PhotoId;
  /** what the picture shows, for screen readers; leave empty when it is decoration */
  alt?: string;
  className?: string;
  imgClassName?: string;
  /** the `sizes` hint: how wide the picture is shown (defaults to a third of the screen) */
  sizes?: string;
  priority?: boolean;
  /** tint the picture with the identity's colours */
  duotone?: boolean;
};

/**
 * A photograph filling its box. The box needs a size (an aspect ratio, a height, or `absolute inset-0`). Pictures are placeholders from Wikimedia Commons: see content/photos.ts.
 */
export function Photo({ id, alt = "", className, imgClassName, sizes = "34vw", priority = false, duotone = false }: Props) {
  const photo = photos[id];
  // next/image `fill` needs a positioned box: keep the caller's own positioning when it gives one
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className ?? "");
  return (
    <div className={cn("overflow-hidden", !positioned && "relative", duotone && "duotone", className)}>
      <Image src={photo.src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
    </div>
  );
}
