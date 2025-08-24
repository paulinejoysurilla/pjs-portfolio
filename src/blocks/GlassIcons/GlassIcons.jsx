/*
	Installed from https://reactbits.dev/tailwind/
*/
import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";


const gradientMapping = {
  blue: "linear-gradient(hsl(223, 90%, 50%), hsl(208, 90%, 50%))",
  purple: "linear-gradient(hsl(283, 90%, 50%), hsl(268, 90%, 50%))",
  red: "linear-gradient(hsl(3, 90%, 50%), hsl(348, 90%, 50%))",
  indigo: "linear-gradient(hsl(253, 90%, 50%), hsl(238, 90%, 50%))",
  orange: "linear-gradient(hsl(43, 90%, 50%), hsl(28, 90%, 50%))",
  green: "linear-gradient(hsl(123, 90%, 40%), hsl(108, 90%, 40%))",
};

const GlassIcons = ({ items, className }) => {
  const { isDarkMode } = useTheme();

  const getBackgroundStyle = (color) => {
    if (gradientMapping[color]) {
      return { background: gradientMapping[color] };
    }
    return { background: color };
  };

  return (
    <div
      className={`grid gap-[6em] grid-cols-2 md:grid-cols-4 lg:grid-cols-6 mx-auto py-[3em] overflow-visible ${className || ""}`}
    >
      {items.map((item, index) => {
        
        return (
          <button
            key={index}
            type="button"
            aria-label={item.label}
            className={`relative bg-transparent outline-none w-[6em] h-[6em] [perspective:24em] [transform-style:preserve-3d] group`}
          >
            {/* BACK PANEL */}
            <span
              className="absolute top-0 left-0 w-full h-full rounded-[1.25em] opacity-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] origin-[100%_100%] rotate-[15deg] group-hover:opacity-100 group-hover:[transform:rotate(25deg)_translate3d(-0.5em,-0.5em,0.5em)] flex items-center justify-center select-none"
              style={{
                ...getBackgroundStyle(isDarkMode ? "#F7EFE5" : "#E3DFFD"),
                boxShadow: "0.5em -0.5em 0.75em hsla(223, 10%, 10%, 0.15)",
                zIndex: 0,
              }}
            >
               <span className={cn(
                    "absolute top-2 right-2 font-semibold text-md drop-shadow-md pointer-events-none transform rotate-[-40deg]",
                    isDarkMode ? "text-primary" : "text-black",
                )}
              >
                {item.level}%
              </span>
            </span>

            {/* MAIN ICON PANEL */}
            <span
            className={cn(
                        "absolute top-0 left-0 w-full h-full rounded-[1.25em] overflow-hidden transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] origin-[80%_50%] flex items-center justify-center backdrop-blur-[0.75em] [-webkit-backdrop-filter:blur(0.75em)] transform group-hover:[transform:translateZ(2em)] z-[10]",
                        isDarkMode ? "bg-[hsla(0,0%,100%,0.15)] shadow-[inset_0_0_0_0.1em_hsla(0,0%,100%,0.3)]" : "bg-[hsla(250,69%,90%,0.15)] shadow-[inset_0_0_0_0.1em_rgba(128,128,128,0.3)]",
                )}
            >
              {/* Battery fill animation */}
              <span
                className="absolute bottom-0 left-0 w-full h-full opacity-70 transition-transform duration-700 ease-in-out origin-bottom scale-y-0 group-hover:scale-y-[var(--scale)]"
                style={{
                  background: isDarkMode ? "#FFFFFF" : "#7969c9",
                  "--scale": item.level / 100,
                  zIndex: 5,
                }}
              ></span>

              {/* Icon */}
              <span className="relative z-20 text-4xl" style={{
                  color: isDarkMode ? "#7F6CE0" : "#000000",
                }}
                aria-hidden="true"
                >
                {item.icon}
              </span>
            </span>

            {/* Label */}
            <span className="absolute top-full left-0 right-0 text-center whitespace-nowrap leading-[2] text-base opacity-100 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] translate-y-0 group-hover:opacity-100 group-hover:[transform:translateY(20%)]">
              {item.label}
            </span>
          </button>
        );
      })}

    </div>
  );
};

export default GlassIcons;