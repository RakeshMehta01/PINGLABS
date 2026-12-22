import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface LogoProps {
  size?: "sm" | "md";
  /** Wrap inside a crisp white lockup when placed on dark backgrounds (supplied PNG is on solid white). */
  onDark?: boolean;
  priority?: boolean;
}

export function Logo({ size = "md", onDark = false, priority = false }: LogoProps) {
  const heightClass = size === "sm" ? "h-4.5 sm:h-5" : "h-4.5 sm:h-6 lg:h-7";
  const image = (
    <Image
      src={siteConfig.brandAssets.wordmark.src}
      alt={siteConfig.brandAssets.wordmark.alt}
      width={siteConfig.brandAssets.wordmark.width}
      height={siteConfig.brandAssets.wordmark.height}
      priority={priority}
      className={`${heightClass} w-auto object-contain select-none`}
    />
  );

  if (onDark) {
    return (
      <Link
        href="/"
        aria-label="PINGLABS Home"
        className="inline-flex items-center rounded-lg bg-white px-3.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {image}
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label="PINGLABS Home"
      className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pl-black"
    >
      {image}
    </Link>
  );
}
