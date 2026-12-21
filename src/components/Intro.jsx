import { motion } from "motion/react";
import { useEffect, useRef } from "react";

// Custom single-stroke signature paths for "Md Raiyan Iqbal".
// Every entry is one pen stroke. Coordinates are in a 1080 x 340 viewBox.
const signaturePaths = [
  // M
  "M 55 235 C 53 185 53 135 57 100 C 61 80 73 80 79 104 C 87 140 97 190 103 230 C 107 250 113 250 117 230 C 123 190 133 140 141 104 C 147 80 159 80 163 104 C 167 140 169 190 171 230 C 173 250 185 250 191 230",
  // d
  "M 205 88 C 205 130 204 180 202 220 C 200 245 180 245 178 215 C 176 185 200 155 225 155 C 240 155 245 175 240 195 C 235 215 245 225 258 215",
  // R stem
  "M 270 235 C 270 185 270 135 270 100",
  // R bowl
  "M 270 100 C 310 95 325 120 320 150 C 315 175 290 185 272 185",
  // R leg
  "M 272 185 C 290 195 310 215 335 235 C 345 243 355 240 365 225",
  // a
  "M 400 170 C 380 155 365 175 365 200 C 365 225 390 230 405 205 C 415 188 420 170 420 160 C 420 180 422 205 430 220 C 435 230 445 225 450 210",
  // i stem
  "M 468 160 C 468 180 469 205 473 220 C 477 232 488 225 493 210",
  // i dot
  "M 470 134 L 472 137",
  // y
  "M 505 160 C 503 185 505 210 515 220 C 525 228 535 215 540 195 C 545 175 547 160 550 150 C 547 180 543 225 535 255 C 527 280 505 280 500 265",
  // a
  "M 595 170 C 575 155 560 175 560 200 C 560 225 585 230 600 205 C 610 188 615 170 615 160 C 615 180 617 205 625 220 C 630 230 640 225 645 210",
  // n
  "M 665 150 C 665 175 665 205 667 225 C 670 235 680 225 687 200 C 693 180 700 155 707 155 C 715 155 717 180 719 205 C 721 225 731 230 741 215",
  // I
  "M 790 100 C 810 90 825 105 815 125 C 805 145 795 170 795 200 C 795 225 810 235 825 220",
  // q
  "M 860 170 C 840 155 825 175 825 200 C 825 225 850 230 865 205 C 875 188 880 170 880 160 C 880 190 878 240 870 270 C 862 295 840 290 835 275",
  // b
  "M 895 88 C 895 130 893 180 891 220 C 889 245 915 245 918 215 C 921 185 900 160 880 165 C 865 170 870 200 890 220 C 900 230 915 225 925 210",
  // a
  "M 960 170 C 940 155 925 175 925 200 C 925 225 950 230 965 205 C 975 188 980 170 980 160 C 980 180 982 205 990 220 C 995 230 1000 225 1005 210",
  // l
  "M 1020 88 C 1020 130 1018 180 1016 220 C 1014 245 1030 245 1040 220 C 1046 205 1050 190 1052 180",
  // finishing underline
  "M 55 260 C 250 250 500 270 900 255",
];

const subtitleFont = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif';

export default function Intro() {
  const pathRefs = useRef([]);

  useEffect(() => {
    const paths = pathRefs.current.filter(Boolean);
    if (!paths.length) return;

    const lengths = paths.map((path) => path.getTotalLength());
    const totalLength = lengths.reduce((sum, len) => sum + len, 0);

    // Timing: start at 0.15s, finish drawing at 2.35s.
    const startDelay = 150;
    const totalDrawTime = 2200;
    const strokeGap = 18;
    const totalGap = strokeGap * (paths.length - 1);
    const activeDrawTime = totalDrawTime - totalGap;

    let delay = startDelay;
    const animations = paths.map((path, index) => {
      const length = lengths[index];
      path.style.strokeDasharray = `${length} ${length}`;
      path.style.strokeDashoffset = length;
      // Force the browser to apply the initial hidden state before animating.
      path.getBoundingClientRect();

      const duration = (length / totalLength) * activeDrawTime;
      const animation = path.animate(
        [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
        {
          duration,
          delay,
          easing: "ease-in-out",
          fill: "forwards",
        }
      );
      delay += duration + strokeGap;
      return animation;
    });

    return () => animations.forEach((animation) => animation.cancel());
  }, []);

  return (
    <motion.section className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden">
      <style>{`
        @keyframes intro-subtitle-fade {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .intro-subtitle {
          opacity: 0;
          animation: intro-subtitle-fade 0.45s ease-out 2.45s forwards;
        }
      `}</style>

      <div className="w-full max-w-[1000px] px-5 sm:px-8 flex flex-col items-center justify-center">
        <svg
          viewBox="0 0 1080 340"
          className="w-full h-auto"
          style={{ display: "block" }}
          role="img"
          aria-label="MD Raiyan Iqbal signature"
        >
          <g
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {signaturePaths.map((d, index) => (
              <path
                key={index}
                ref={(el) => {
                  pathRefs.current[index] = el;
                }}
                d={d}
                strokeDasharray="10000 10000"
                strokeDashoffset="10000"
              />
            ))}
          </g>
        </svg>

        <div className="intro-subtitle mt-0 sm:mt-1">
          <span
            className="block text-center text-[10px] sm:text-xs md:text-sm tracking-[0.32em] text-white/80 uppercase"
            style={{ fontFamily: subtitleFont }}
          >
            MERN STACK DEVELOPER
          </span>
        </div>
      </div>
    </motion.section>
  );
}