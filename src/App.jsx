import React, { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Works from "./components/Works";
import Footer from "./components/Footer";
import Menu from "./components/Menu";
import CursorLabel from "./components/CursorLabel";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { flushSync } from "react-dom";
import { themeColors } from "./theme";

const holdScrollPosition = () => {
  const heldY = window.scrollY;
  const preventScroll = (e) => e.preventDefault();
  const restorePosition = () => {
    if (Math.abs(window.scrollY - heldY) > 1) window.scrollTo(0, heldY);
  };

  window.addEventListener("wheel", preventScroll, { passive: false });
  window.addEventListener("touchmove", preventScroll, { passive: false });
  window.addEventListener("scroll", restorePosition);

  return () => {
    window.removeEventListener("wheel", preventScroll);
    window.removeEventListener("touchmove", preventScroll);
    window.removeEventListener("scroll", restorePosition);
  };
};

function App() {
  const [show, setShow] = useState(false);
  const [theme, setTheme] = useState("dark");
  const isCurtainBusy = useRef(true);
  const appRef = useRef();

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme ?? "dark");
  }, []);

  const applyTheme = (nextTheme) => {
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      console.warn("Theme preference could not be saved");
    }
    flushSync(() => setTheme(nextTheme));
  };

  const toggleTheme = () => {
    if (isCurtainBusy.current) return;
    const nextTheme = theme === "dark" ? "light" : "dark";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme(nextTheme);
      return;
    }

    isCurtainBusy.current = true;
    const releaseScroll = holdScrollPosition();
    const stagger = { each: 0.04, from: "end" };

    gsap
      .timeline({
        onComplete: () => {
          isCurtainBusy.current = false;
          releaseScroll();
        },
      })
      .set(".cover-bars", { autoAlpha: 1 })
      .set(".cover-bars div", {
        y: "-100%",
        backgroundColor: themeColors[nextTheme].page,
      })
      .to(".cover-bars div", {
        y: 0,
        duration: 0.45,
        ease: "power3.inOut",
        stagger,
      })
      .call(() => applyTheme(nextTheme))
      .to(
        ".cover-bars div",
        { y: "-100%", duration: 0.45, ease: "power3.inOut", stagger },
        "+=0.1",
      )
      .set(".cover-bars", { autoAlpha: 0 });
  };

  const handleClick = () => {
    if (show == false) {
      gsap.to(".bar", { y: 0, stagger: 0.1 });
      gsap.to(".menu-link", { opacity: 1, y: 0, stagger: 0.1, delay: 0.9 });
    } else {
      gsap.to(".bar", { y: "-100%" });
      gsap.to(".menu-link", { opacity: 0, y: 20, stagger: 0.1 });
    }
  };

  useGSAP(
    () => {
      gsap.to(".cover-bars div", { y: "-100%", stagger: 0.1, delay: 1 });
      gsap.to(".cover-bars", {
        delay: 2.1,
        autoAlpha: 0,
        onComplete: () => {
          isCurtainBusy.current = false;
        },
      });
    },
    { scope: appRef },
  );

  return (
    <div ref={appRef} className="relative min-h-screen bg-page text-ink">
      <div className="w-full relative z-[2]">
        <Navbar
          show={show}
          setShow={setShow}
          onClick={handleClick}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <Menu show={show} setShow={setShow} />
        <Hero theme={theme} />
        <About theme={theme} />
        <Works />
        <Footer />
      </div>

      <CursorLabel />

      <div className="lines-cont fixed top-0 left-0 w-full h-screen flex gap-0">
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
      </div>

      <div className="cover-bars z-[3] fixed top-0 left-0 w-full h-screen flex gap-0">
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}

export default App;
