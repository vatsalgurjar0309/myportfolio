import { useEffect, useState } from "react";
import type { BjorkTone } from "./liquid-text-core-palette";

export function useBjorkTone(tone?: BjorkTone): BjorkTone {
  const [systemTone, setSystemTone] = useState<BjorkTone>("light");

  useEffect(() => {
    if (tone || typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemTone(mq.matches ? "dark" : "light");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [tone]);

  return tone ?? systemTone;
}
