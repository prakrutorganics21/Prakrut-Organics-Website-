import { useCallback, useEffect, useId, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { sitePhotos } from "@/lib/garlic-content";

const cloves = [
  {
    outline:
      "M94 134 Q106 152 132 156 Q178 171 173 208 Q156 227 112 216 Q75 205 85 172 Q83 151 94 134Z",
    x: 129,
    y: 179,
    dx: -120,
    dy: 44,
  },
  {
    outline:
      "M195 90 Q208 111 201 128 Q182 159 146 166 Q115 170 102 141 Q103 128 152 119 Q181 114 195 90Z",
    x: 153,
    y: 132,
    dx: -75,
    dy: -36,
  },
  {
    outline:
      "M168 50 Q176 61 189 57 Q234 56 258 83 Q279 109 283 131 Q257 149 227 139 Q201 130 194 115 Q178 109 167 94 Q163 73 168 50Z",
    x: 229,
    y: 101,
    dx: -3,
    dy: -69,
  },
  {
    outline:
      "M307 88 Q286 110 294 133 Q304 156 279 177 Q252 196 226 184 Q210 170 202 144 Q236 135 251 121 Q280 96 307 88Z",
    x: 254,
    y: 151,
    dx: 72,
    dy: -36,
  },
  {
    outline:
      "M335 84 Q349 95 367 101 Q404 112 420 144 L433 181 Q414 165 388 161 Q354 158 345 142 Q328 122 335 84Z",
    x: 380,
    y: 134,
    dx: 133,
    dy: 8,
  },
  {
    outline:
      "M264 218 Q279 183 320 173 Q357 157 376 196 Q387 221 366 234 Q351 243 318 227 Q286 211 264 218Z",
    x: 323,
    y: 205,
    dx: 72,
    dy: 63,
  },
];

export const journeySteps = [
  "Global garlic sourcing",
  "Import & procurement",
  "Machine-based clove separation",
  "Sorting & inspection",
  "Packaging",
  "Commercial distribution",
];

export function GarlicSeparation() {
  const ref = useRef<HTMLElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const frame = useRef(0);
  const interacted = useRef(false);
  const [stage, setStage] = useState("Whole bulb");
  const id = useId();

  const update = useCallback((value: number) => {
    const label =
      value === 0 ? "Whole bulb" : value === 100 ? "Skin-on cloves" : "Separating cloves";
    ref.current?.style.setProperty("--separation", String(value / 100));
    if (slider.current) {
      slider.current.value = String(value);
      slider.current.setAttribute("aria-valuetext", `${label}, ${value}%`);
    }
    setStage(label);
  }, []);

  const play = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update(100);
      return;
    }
    update(0);
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1050);
      update(Math.round(progress * progress * (3 - 2 * progress) * 100));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [update]);

  useEffect(() => {
    const figure = ref.current;
    const observer =
      figure && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              if (!entry?.isIntersecting) return;
              observer?.disconnect();
              if (
                !interacted.current &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                play();
            },
            { threshold: 0.35 },
          )
        : null;
    if (figure) observer?.observe(figure);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [play]);

  function selectPosition(value: number) {
    interacted.current = true;
    cancelAnimationFrame(frame.current);
    update(value);
  }

  const bulbPath =
    "M308 90 Q339 74 334 42 Q325 41 307 56 Q283 74 265 82 Q242 96 244 131 Q245 169 279 179 Q295 186 298 195 Q309 181 320 180 Q358 170 359 138 Q364 107 343 96 Q329 89 308 90Z";
  return (
    <figure ref={ref} className="separation-demo">
      <svg
        viewBox="0 0 450 257"
        role="img"
        aria-label="A whole red garlic bulb separates into six skin-on cloves"
      >
        <defs>
          <clipPath id={`${id}-bulb`}>
            <path d={bulbPath} />
          </clipPath>
          {cloves.map(({ outline }, index) => (
            <clipPath key={outline} id={`${id}-clove-${index}`}>
              <path d={outline} />
            </clipPath>
          ))}
        </defs>
        <g transform="translate(-78 5)">
          <g className="separation-bulb">
            <image
              href={sitePhotos.bulbPhoto}
              width="450"
              height="257"
              clipPath={`url(#${id}-bulb)`}
            />
          </g>
        </g>
        {cloves.map(({ outline, x, y, dx, dy }, index) => (
          <g key={outline} transform={`translate(${225 - x} ${129 - y})`}>
            <g
              className="separation-clove"
              style={{
                transform: `translate(calc(var(--separation) * ${dx}px), calc(var(--separation) * ${dy}px))`,
              }}
            >
              <image
                href={sitePhotos.clovesPhoto}
                width="450"
                height="257"
                clipPath={`url(#${id}-clove-${index})`}
              />
            </g>
          </g>
        ))}
      </svg>
      <figcaption className="separation-controls">
        <div className="separation-controls-heading">
          <label htmlFor={`${id}-progress`}>Explore the separation</label>
          <span className="separation-stage">{stage}</span>
        </div>
        <p id={`${id}-instructions`}>
          Drag the slider or use the arrow keys to separate the cloves.
        </p>
        <input
          ref={slider}
          id={`${id}-progress`}
          aria-describedby={`${id}-instructions`}
          aria-valuetext="Whole bulb, 0%"
          type="range"
          min={0}
          max={100}
          defaultValue={0}
          onChange={(event) => selectPosition(event.currentTarget.valueAsNumber)}
        />
        <div className="separation-control-actions">
          <button type="button" onClick={() => selectPosition(0)}>
            Whole bulb
          </button>
          <button
            type="button"
            className="separation-replay"
            onClick={() => {
              interacted.current = true;
              play();
            }}
          >
            <RotateCcw size={15} aria-hidden="true" /> Replay
          </button>
          <button type="button" onClick={() => selectPosition(100)}>
            Skin-on cloves
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
