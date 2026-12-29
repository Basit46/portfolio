import React, { useRef } from "react";
import { HiArrowUpRight as Arrow } from "react-icons/hi2";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Footer = () => {
  const footerRef = useRef();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: footerRef.current, start: "top 80%" },
      });

      tl.from(".footer-text1", {
        opacity: 0,
        y: 50,
      }).from(".footer-text2", {
        opacity: 0,
        y: 20,
        stagger: 0.2,
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="px-[6%] sm:px-[8%] lg:px-[10%] vsm:min-h-screen pt-[120px] pb-[50px] gap-[80px] flex flex-col justify-between"
    >
      <div>
        <h2
          className="footer-text1 font-extrabold leading-none tracking-tight"
          style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
        >
          Let's Connect
        </h2>
        <p className="footer-text2 mt-6 text-ink/60 text-lg">
          Have a product to build or a role to fill?{" "}
          <br className="sm:hidden" />
          Send me an email.
        </p>
      </div>

      <div>
        <div className="footer-text2">
          <a
            href="mailto:hassanbasitope@gmail.com"
            className="group flex items-center justify-between gap-4 pb-4 border-b border-ink/25 text-accent font-medium leading-tight"
            style={{ fontSize: "clamp(1.2rem, 4.5vw, 4rem)" }}
          >
            hassanbasitope@gmail.com
            <Arrow
              aria-hidden
              className="shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
            />
          </a>
        </div>

        <div className="footer-text2 mt-6 flex flex-wrap gap-x-8 gap-y-2 text-lg text-ink/70">
          <a
            href="https://www.linkedin.com/in/hassanbasit"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Basit46"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 hover:text-accent transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
