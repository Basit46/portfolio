import React, { useRef, useState } from "react";
import { projects } from "../works";
import { HiArrowUpRight as Arrow } from "react-icons/hi2";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Works = () => {
  const worksRef = useRef();
  const pointerRef = useRef({ x: null, y: null });
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray(".project-row").forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top center",
            end: "bottom center",
            onToggle: ({ isActive }) => isActive && setActiveIndex(i),
          });
        });
      });

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils.toArray(".project-row").forEach((row) => {
            gsap.from(row, {
              opacity: 0,
              y: 30,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: row, start: "top 85%" },
            });
          });
        },
      );
    },
    { scope: worksRef },
  );

  return (
    <section
      id="works"
      ref={worksRef}
      className="px-[6%] sm:px-[8%] lg:px-[10%] pt-28 pb-16 md:pb-24 lg:pb-32"
    >
      <h2
        className="font-extrabold leading-[1.0] tracking-tight"
        style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
      >
        Proof of Work.
      </h2>
      <p
        className="mt-4 text-ink/60 max-w-[400px]"
        style={{ fontSize: "clamp(0.9rem, 2vw, 1.1rem)" }}
      >
        A selection of projects built across web and on-chain.
      </p>

      <div className="mt-14 lg:mt-20 lg:flex lg:items-start">
        <ul className="flex flex-col gap-14 lg:gap-0 lg:w-1/2">
          {projects.map((project, i) => (
            <li key={project.name} className="project-row">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="View Live"
                onFocus={() => setActiveIndex(i)}
                onMouseMove={(e) => {
                  const { x, y } = pointerRef.current;
                  if (x === e.clientX && y === e.clientY) return;
                  pointerRef.current = { x: e.clientX, y: e.clientY };
                  setActiveIndex(i);
                }}
                className={`flex flex-col lg:py-[1.1vw] transition-colors duration-200 ${
                  i === activeIndex ? "" : "lg:text-ink/50"
                }`}
              >
                <img
                  className="lg:hidden order-first mb-5 w-full aspect-[19/9] object-cover object-top border border-ink/10"
                  src={project.img}
                  alt={`Screenshot of ${project.name}`}
                  loading="lazy"
                />
                <span className="flex items-baseline gap-4 lg:gap-6">
                  <span className="text-sm font-medium tabular-nums opacity-70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="font-extrabold leading-[1.1] tracking-tight"
                    style={{ fontSize: "clamp(1.75rem, 3.6vw, 4rem)" }}
                  >
                    {project.name}
                  </h3>
                  <Arrow
                    aria-hidden
                    className="lg:hidden ml-auto shrink-0 self-center text-xl text-accent"
                  />
                </span>
                <span className="lg:hidden mt-3 text-ink/60 leading-relaxed">
                  {project.desc}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href={activeProject.link}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          data-cursor-label="View Live"
          className="group hidden lg:block lg:w-1/2 sticky top-[calc(50vh-15vw)]"
        >
          <div className="relative aspect-[19/9] overflow-hidden bg-ink/5 border border-ink/10">
            {projects.map((project, i) => (
              <img
                key={project.name}
                className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                  i === activeIndex ? "opacity-100" : "opacity-0"
                }`}
                src={project.img}
                alt=""
                loading="lazy"
              />
            ))}
          </div>
          <p className="mt-5 min-h-[5.5rem] text-ink/70 leading-relaxed max-w-[540px]">
            {activeProject.desc}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-accent font-medium">
            View Live
            <Arrow
              aria-hidden
              className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </span>
        </a>
      </div>
    </section>
  );
};

export default Works;
