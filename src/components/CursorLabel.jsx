import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const OFFSET = 18;
const EDGE_GAP = 8;

const CursorLabel = () => {
  const labelRef = useRef();
  const [label, setLabel] = useState("");
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const element = labelRef.current;
    const isMotionReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const follow = { duration: isMotionReduced ? 0 : 0.25, ease: "power3.out" };
    const moveX = gsap.quickTo(element, "x", follow);
    const moveY = gsap.quickTo(element, "y", follow);
    let pointer = null;
    let wasShown = false;

    const hide = () => {
      wasShown = false;
      setIsShown(false);
    };

    const update = (target) => {
      const nextLabel = target?.closest?.("[data-cursor-label]")?.dataset
        .cursorLabel;
      if (!nextLabel) {
        hide();
        return;
      }

      const x = Math.min(
        pointer.x + OFFSET,
        window.innerWidth - element.offsetWidth - EDGE_GAP,
      );
      const y = Math.min(
        pointer.y + OFFSET,
        window.innerHeight - element.offsetHeight - EDGE_GAP,
      );
      moveX(x, wasShown ? undefined : x);
      moveY(y, wasShown ? undefined : y);

      wasShown = true;
      setLabel(nextLabel);
      setIsShown(true);
    };

    const handleMove = (e) => {
      if (e.pointerType !== "mouse" || e.buttons !== 0) {
        hide();
        return;
      }
      pointer = { x: e.clientX, y: e.clientY };
      update(e.target);
    };

    const handleScroll = () => {
      if (pointer) update(document.elementFromPoint(pointer.x, pointer.y));
    };

    const handleLeave = () => {
      pointer = null;
      hide();
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerdown", hide);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", hide);
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      gsap.killTweensOf(element);
    };
  }, []);

  return (
    <div
      ref={labelRef}
      aria-hidden
      className="fixed top-0 left-0 z-[2] pointer-events-none"
    >
      <span
        className={`block origin-top-left rounded-full bg-accent px-3 py-1.5 text-sm font-medium leading-none text-page whitespace-nowrap transition ease-out motion-reduce:transition-opacity ${
          isShown
            ? "opacity-100 scale-100 duration-200"
            : "opacity-0 scale-90 motion-reduce:scale-100 duration-100"
        }`}
      >
        {label}
      </span>
    </div>
  );
};

export default CursorLabel;
