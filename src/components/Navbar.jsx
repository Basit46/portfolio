import React, { lazy } from "react";
import { FaTimes } from "react-icons/fa";
import { FaBarsStaggered as Bars } from "react-icons/fa6";
import { HiOutlineMoon as Moon, HiOutlineSun as Sun } from "react-icons/hi2";
import { Link } from "react-scroll";
import ClientOnly from "./ClientOnly";
import { themeColors } from "../theme";

const Globe = lazy(() => import("./Globe"));

const Navbar = ({ show, setShow, onClick, theme, onToggleTheme }) => {
  const { page, ink, accent } = themeColors[theme];

  return (
    <nav
      className={`${
        show ? "text-page" : "text-ink"
      } fixed z-[11] w-full px-[10%] py-[20px] flex justify-between items-center`}
    >
      <Link
        to="hero"
        href="#hero"
        smooth={true}
        duration={500}
        onClick={() => setShow(false)}
        aria-label="Basit, back to top"
        className="block size-12 -ml-1"
      >
        <ClientOnly
          fallback={
            <svg
              aria-hidden
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              className="size-full"
            >
              <circle cx="24" cy="24" r="20.5" />
              <ellipse cx="24" cy="24" rx="8" ry="20.5" />
              <path d="M3.5 24h41" />
            </svg>
          }
        >
          <Globe
            meridians={10}
            parallels={3}
            color={show ? page : ink}
            activeColor={show ? page : accent}
            background={show ? ink : page}
            opacity={1}
            isDraggable={false}
          />
        </ClientOnly>
      </Link>
      <div className="flex items-center gap-6">
        <button
          onClick={onToggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {theme === "dark" ? (
            <Sun className="text-[1.75rem]" />
          ) : (
            <Moon className="text-[1.75rem]" />
          )}
        </button>
        <button
          aria-label={show ? "Close menu" : "Open menu"}
          onClick={() => {
            setShow((prev) => !prev);
            onClick();
          }}
        >
          {show ? (
            <FaTimes className="text-[2rem] text-[red]" />
          ) : (
            <Bars className="text-[2rem]" />
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
