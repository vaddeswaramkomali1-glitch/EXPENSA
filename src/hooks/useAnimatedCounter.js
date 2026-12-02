
import { useEffect, useState } from "react";
import { animate } from "motion/react";

import useReducedMotion from "./useReducedMotion";

function useAnimatedCounter(
  value = 0,
  {
    duration = 1.2,
    decimals = 0,
    prefix = "",
    suffix = "",
  } = {}
) {
  const [count, setCount] = useState(0);

  const shouldReduceMotion = useReducedMotion();

  const target = Number(value);

  const safeTarget = Number.isFinite(target) ? target : 0;

  useEffect(() => {
    // Show the final value immediately if reduced motion is enabled.
    if (shouldReduceMotion) {
      setCount(safeTarget);
      return;
    }

    setCount(0);

    const controls = animate(0, safeTarget, {
      duration,
      ease: "easeOut",
      onUpdate: (latestValue) => {
        setCount(latestValue);
      },
    });

    return () => {
      controls.stop();
    };
  }, [safeTarget, duration, shouldReduceMotion]);

  // Format the animated number.
  const formattedCount = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(count);

  return `${prefix}${formattedCount}${suffix}`;
}

export default useAnimatedCounter;
