"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import StarfieldFallback from "./StarfieldFallback";

const Starfield = dynamic(() => import("./Starfield"), {
  ssr: false,
  loading: () => <StarfieldFallback />,
});

export default function StarfieldWrapper() {
  const [useWebGL, setUseWebGL] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (gl && !mq.matches) {
        setUseWebGL(true);
      }
    } catch {
      setUseWebGL(false);
    }
  }, []);

  if (reducedMotion || !useWebGL) {
    return <StarfieldFallback />;
  }

  return (
    <Suspense fallback={<StarfieldFallback />}>
      <Starfield />
    </Suspense>
  );
}
