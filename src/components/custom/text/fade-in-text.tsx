"use client";

import { ComponentProps, useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

type FadeInTextProps = {
  duration?: number;
  delay?: number;
  fadeInOnLoad?: boolean;
} & ComponentProps<"div">;

export const FadeInText = ({
  children,
  duration = 2,
  delay = 0,
  fadeInOnLoad = true,
  ...props
}: FadeInTextProps) => {
  const textRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const target = textRef.current;
    if (!target) return;

    // Set initial state - more dramatic starting position
    gsap.set(target, { 
      opacity: 0,
      scale: 0.9,
      filter: "blur(10px)"
    });

    if (fadeInOnLoad) {
      gsap.to(target, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: duration,
        delay: delay,
        ease: "expo.out",
      });
    }
  }, [duration, delay, fadeInOnLoad]);

  return (
    <div {...props} ref={textRef}>
      {children}
    </div>
  );
};
