import { useState } from "react";
import { brandAssets } from "../config/links";
import { useApp } from "../context/AppContext";

interface BrandLogoProps {
  size?: "header" | "hero" | "footer";
}

export function BrandLogo({ size = "header" }: BrandLogoProps) {
  const { theme, t } = useApp();
  const [imgError, setImgError] = useState(false);

  const src = theme === "dark" ? brandAssets.logoDark : brandAssets.logoLight;

  if (imgError) {
    return (
      <span className="font-display text-lg font-bold tracking-tight text-[#1E1030] dark:text-[#F8F5FC] whitespace-nowrap">
        {t.brandFull}
      </span>
    );
  }

  const sizeClasses =
    size === "hero"
      ? "h-44 w-72 sm:h-52 sm:w-88"
      : size === "footer"
        ? "h-20 w-36"
        : "h-12 w-24 sm:h-13 sm:w-28";

  return (
    <div className={`relative overflow-hidden shrink-0 ${sizeClasses}`}>
      <img
        src={src}
        alt={t.brandFull}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover object-center scale-[1.35] select-none mix-blend-multiply dark:mix-blend-lighten"
      />
    </div>
  );
}
