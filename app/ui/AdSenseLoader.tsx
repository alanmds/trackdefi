"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_SRC, adsenseAllowedOn } from "../adsense";

/**
 * Google AdSense (ver app/adsense.ts): o código do painel, inserido no
 * <head> uma vez por aba, em toda página menos a de carteira.
 */
export default function AdSenseLoader() {
  const pathname = usePathname();
  useEffect(() => {
    if (!adsenseAllowedOn(pathname)) return;
    if (document.querySelector(`script[src="${ADSENSE_SRC}"]`)) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = ADSENSE_SRC;
    s.crossOrigin = "anonymous";
    document.head.appendChild(s);
  }, [pathname]);
  return null;
}
