import { motion, useReducedMotion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  /** Animation direction. Default "up" (matches mesudtechnologies.com style). */
  direction?: Direction;
  /** Delay in seconds. */
  delay?: number;
  /** Duration in seconds. */
  duration?: number;
  /** Distance in px to travel. */
  distance?: number;
  /** Trigger only once when scrolled into view. */
  once?: boolean;
  /** Viewport amount required to trigger (0-1). */
  amount?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "span";
}

const buildVariants = (
  direction: Direction,
  distance: number,
  duration: number,
  delay: number,
): Variants => {
  const offset =
    direction === "up"
      ? { y: distance }
      : direction === "down"
        ? { y: -distance }
        : direction === "left"
          ? { x: distance }
          : direction === "right"
            ? { x: -distance }
            : {};

  return {
    hidden: { opacity: 0, ...offset },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };
};

/**
 * Reveal — scroll-triggered fade/slide animation that mirrors mesudtechnologies.com.
 * Wrap any section or element to give it the same motion language sitewide.
 */
const Reveal = ({
  children,
  direction = "up",
  delay = 0,
  duration = 0.9,
  distance = 48,
  once = true,
  amount = 0.05,
  className,
  as = "div",
}: RevealProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const Tag = as as keyof JSX.IntrinsicElements;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as] as typeof motion.div;
  const variants = buildVariants(direction, distance, duration, delay);

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount, margin: "0px 0px 15% 0px" }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
