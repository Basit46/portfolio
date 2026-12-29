import React, { lazy, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ClientOnly from "./ClientOnly";
import { themeColors } from "../theme";

const Globe = lazy(() => import("./Globe"));

gsap.registerPlugin(useGSAP, ScrollTrigger);

const About = ({ theme }) => {
  const aboutRef = useRef();

  useGSAP(
    () => {
      gsap.from(".about1", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 50%",
        },
      });

      gsap.from(".about-globe", {
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 50%",
        },
      });
    },
    { scope: aboutRef },
  );

  return (
    <div id="about" ref={aboutRef} className="relative pt-28 pb-16 md:pb-24 lg:py-32 lg:min-h-[720px] lg:flex lg:items-center">
      <div className="about1 px-[6%] sm:px-[8%] lg:px-[10%] max-w-[1200px]">
        <h2
          className="font-bold leading-[1.0] tracking-tight"
          style={{ fontSize: "clamp(2.2rem, 6vw, 5rem)" }}
        >
          I build <br />
          products <br />
          that actually ship.
        </h2>

        <p
          className="mt-5 md:mt-7 max-w-[540px] lg:max-w-[min(540px,40vw)] leading-relaxed text-ink/60"
          style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)" }}
        >
          I'm Hassan Basit, a full-stack and mobile engineer in Lagos, Nigeria,
          focused on performant UIs, clean architecture and on-chain
          integrations, from pixel-perfect frontends to production.
        </p>
      </div>

      <div
        data-cursor-label="Drag"
        className="about-globe hidden lg:block absolute right-[10%] top-1/2 -translate-y-1/2 w-[36%] max-w-[600px] aspect-square"
      >
        <ClientOnly>
          <Globe
            color={themeColors[theme].ink}
            activeColor={themeColors[theme].accent}
            background={themeColors[theme].page}
          />
        </ClientOnly>
      </div>
    </div>
  );
};

export default About;
