import { useInView } from "framer-motion";
import { useRef } from "react";

export const useScrollReveal = (margin: string = "-80px") => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: margin as any });
  return { ref, isInView };
};
