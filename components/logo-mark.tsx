import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoMarkProps = {
  size?: number;
  className?: string;
  /**
   * Soft white pad so the dual-tone mark stays crisp on blue/navy
   * gradient buttons and badges.
   */
  padded?: boolean;
  alt?: string;
  priority?: boolean;
};

export function LogoMark({
  size = 20,
  className,
  padded = false,
  alt = "",
  priority = false,
}: LogoMarkProps) {
  const image = (
    <Image
      src="/logo.png"
      alt={alt}
      width={size}
      height={size}
      className={cn("shrink-0 object-contain", !padded && className)}
      priority={priority}
    />
  );

  if (!padded) return image;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md bg-white/95 p-px shadow-sm shadow-black/10",
        className
      )}
      style={{ width: size + 2, height: size + 2 }}
      aria-hidden={alt ? undefined : true}
    >
      {image}
    </span>
  );
}
