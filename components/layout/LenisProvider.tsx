"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

export default function LenisProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/dashboard")) return;

    let lenis: Lenis | null = null;
    let rafId: number;

    const initLenis = () => {
      if (window.innerWidth < 1024) {
        if (lenis) {
          lenis.destroy();
          lenis = null;
        }
        return;
      }

      if (!lenis) {
        lenis = new Lenis({
          lerp: 0.08,
          smoothWheel: true,
          wheelMultiplier: 1,
        });

        const raf = (time: number) => {
          lenis?.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      }
    };

    initLenis();

    const handleResize = () => {
      initLenis();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, [pathname]);

  return null;
}
