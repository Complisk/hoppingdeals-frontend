"use client";

import { createElement, useState } from "react";
import { getTicketColors } from "@/lib/deal";
import { cn } from "@/lib/utils";
import { getCategoryIcon } from "./categoryIcons";

const SIZE_CLASSES = {
  sm: { box: "h-10 w-10", icon: "h-5 w-5" },
  md: { box: "h-12 w-12", icon: "h-6 w-6" },
  lg: { box: "h-24 w-24", icon: "h-11 w-11" },
} as const;

interface BusinessLogoProps {
  name: string;
  logoUrl?: string | null;
  /** Primary category, used to pick the stand-in artwork */
  category?: string | null;
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
}

// Logo tile. Without a logo (or when it fails to load) it shows the business
// category's icon on that category's colors.
const BusinessLogo = ({
  name,
  logoUrl,
  category,
  size = "md",
  className,
}: BusinessLogoProps) => {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(logoUrl) && !failed;
  const colors = getTicketColors(category);

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-xl",
        SIZE_CLASSES[size].box,
        className,
      )}
      style={
        showImage
          ? undefined
          : { background: `linear-gradient(135deg, ${colors.light}, ${colors.dark})` }
      }
    >
      {showImage ? (
        <img
          src={logoUrl as string}
          alt={`${name} logo`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full bg-card object-cover"
        />
      ) : (
        createElement(getCategoryIcon(category), {
          className: cn("text-white drop-shadow", SIZE_CLASSES[size].icon),
          "aria-hidden": true,
        })
      )}
    </div>
  );
};

export default BusinessLogo;
