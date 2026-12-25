"use client";

import { useEffect, useState } from "react";
import Snowfall from "react-snowfall";
import "./christmas-effect.css";

interface ChristmasEffectsProps {
  enabled?: boolean;
}

const LIGHT_COUNT = 20;
const SVG_WIDTH = 1440;
const SPACING = SVG_WIDTH / (LIGHT_COUNT - 1);

const wirePath = Array.from({ length: LIGHT_COUNT - 1 }, (_, index) => {
  const middleX = index * SPACING + SPACING / 2;
  const endX = (index + 1) * SPACING;

  return `Q ${middleX} 30 ${endX} 8`;
}).join(" ");

export default function ChristmasEffects({
  enabled = true,
}: ChristmasEffectsProps) {
  // Hooks must be inside the component
  const [snowflakeImages, setSnowflakeImages] = useState<HTMLImageElement[]>(
    [],
  );
  const [currentTheme, setCurrentTheme] = useState("light");

  useEffect(() => {
    const getCurrentTheme = () =>
      document.documentElement.getAttribute("data-theme") || "light";

    setCurrentTheme(getCurrentTheme());
    let objectUrls: string[] = [];

    const loadSnowflakeImages = async () => {
      try {
        // Let the browser resolve the actual theme colour
        const themeElement = document.createElement("div");

        themeElement.style.color = "var(--foreground)";
        document.body.appendChild(themeElement);

        const snowflakeColor = getComputedStyle(themeElement).color;

        themeElement.remove();

        const snowflakePaths = [
          "/snowflakes/snowflake-1.svg",
          "/snowflakes/snowflake-2.svg",
          "/snowflakes/snowflake-3.svg",
        ];

        const images = await Promise.all(
          snowflakePaths.map(async (path) => {
            const response = await fetch(path);

            if (!response.ok) {
              throw new Error(`Could not fetch ${path}`);
            }

            const svgText = await response.text();

            const coloredSvg = svgText.replace(/currentColor/g, snowflakeColor);

            const blob = new Blob([coloredSvg], {
              type: "image/svg+xml",
            });

            const objectUrl = URL.createObjectURL(blob);
            objectUrls.push(objectUrl);

            const image = new Image();
            image.src = objectUrl;

            await image.decode();

            return image;
          }),
        );

        // setSnowflakeImages((previousImages) => {
        //   console.log(
        //     "Previous and new images are the same:",
        //     previousImages.map((image, index) => image === images[index]),
        //   );

        //   return images;
        // });
        setSnowflakeImages(images);
      } catch (error) {
        console.error("Failed to load snowflakes:", error);
      }
    };

    // Watch for manual theme changes
    const observer = new MutationObserver(() => {
      setCurrentTheme(
        document.documentElement.getAttribute("data-theme") || "light",
      );

      loadSnowflakeImages();
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Watch for system theme changes
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemThemeChange = () => {
      if (!document.documentElement.hasAttribute("data-theme")) {
        loadSnowflakeImages();
      }
    };

    systemTheme.addEventListener("change", handleSystemThemeChange);

    return () => {
      observer.disconnect();
      systemTheme.removeEventListener("change", handleSystemThemeChange);
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="christmas-effects">
      {/* Falling crystalline snowflakes */}
      {snowflakeImages.length > 0 && (
        <Snowfall
          key={currentTheme + snowflakeImages[0].src}
          images={snowflakeImages}
          snowflakeCount={80}
          speed={[0.5, 2]}
          radius={[4, 10]}
          wind={[-0.5, 1]}
          rotationSpeed={[-1, 1]}
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            zIndex: 9999,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Christmas lights */}
      <div className="christmas-lights" aria-hidden="true">
        <svg
          viewBox="0 0 1440 65"
          preserveAspectRatio="none"
          className="christmas-wire"
        >
          <path
            d={`M 0 8 ${wirePath}`}
            fill="none"
            stroke="#55443D"
            strokeWidth="2"
          />

          {[0, 1].map((side) => (
            <g
              key={side}
              transform={
                side === 0
                  ? "translate(0, 7)"
                  : "translate(1440, 7) scale(-1, 1)"
              }
            >
              <path
                d="M18 2 L7 17 H13 L3 30 H12 L1 43 H35 L24 30 H33 L23 17 H29 Z"
                fill="#16834A"
                stroke="#0D6035"
                strokeWidth="1"
                strokeLinejoin="round"
              />

              <rect x="15" y="42" width="7" height="8" fill="#8B542E" />

              <path
                d="M18 0 L20 5 L25 5 L21 8 L23 13 L18 10 L13 13 L15 8 L11 5 L16 5 Z"
                fill="#FFD166"
              />

              <circle cx="13" cy="20" r="2.5" fill="#FF4545" />
              <circle cx="24" cy="29" r="2.5" fill="#FFD166" />
              <circle cx="12" cy="36" r="2.5" fill="#FF4545" />
              <circle cx="25" cy="18" r="2" fill="#FFD166" />
            </g>
          ))}

          {Array.from({ length: LIGHT_COUNT }).map((_, index) => {
            const x = index * SPACING;

            return (
              <g key={index}>
                <rect
                  x={x - 3}
                  y="5"
                  width="6"
                  height="7"
                  rx="1"
                  fill="#55443D"
                />

                <path
                  d={`
                    M ${x - 4} 12
                    Q ${x - 5} 19 ${x} 24
                    Q ${x + 5} 19 ${x + 4} 12
                    Z
                  `}
                  className={`bulb bulb-${index % 3}`}
                  style={{
                    animationDelay: `${index * 0.17}s`,
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
