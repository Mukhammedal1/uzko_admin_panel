import Image from "next/image";

import {
  LOGO_HEIGHT,
  LOGO_SOURCE,
  LOGO_WIDTH,
} from "@/constants/common/logo.constants";
import { cn } from "@/lib/utils";

type BaseLogoProps = {
  label?: string;
  className?: string;
};

export function BaseLogo({ label = "", className }: BaseLogoProps) {
  return (
    <Image
      src={LOGO_SOURCE}
      alt={label}
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      unoptimized
      loading="eager"
      className={cn(
        "h-8 w-auto shrink-0 dark:hue-rotate-180 dark:invert",
        className,
      )}
    />
  );
}
