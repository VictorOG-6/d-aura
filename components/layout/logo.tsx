import { SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "default" | "light";
  className?: string;
  href?: string;
};

/** Logo asset includes extra transparent padding; scale inside a clipped box to crop it. */
const LOGO_CLIP_CLASS =
  "relative block overflow-hidden h-11 w-[10.75rem] sm:h-12 sm:w-[12rem] md:h-[3.75rem] md:w-[14.25rem]";

const LOGO_IMAGE_CLASS = "object-contain object-center origin-center";

export function Logo({
  variant = "default",
  className,
  href = "/",
}: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href={href}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <span className={LOGO_CLIP_CLASS}>
        <Image
          src="/logo.png"
          alt={SITE_NAME}
          fill
          sizes="(max-width: 640px) 172px, 228px"
          className={cn(LOGO_IMAGE_CLASS, isLight && "brightness-0 invert")}
          priority
        />
      </span>
    </Link>
  );
}
