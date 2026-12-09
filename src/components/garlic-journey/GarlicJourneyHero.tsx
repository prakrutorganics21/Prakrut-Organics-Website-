import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import { GarlicJourneyScene } from "./GarlicJourneyScene";
import { scenes } from "./scenes";
import "./garlic-journey.css";

const desktopQuery =
  "(min-width: 768px) and (min-height: 640px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const mobileQuery = "(max-width: 767px), (pointer: coarse)";
const sceneLength = 5600;
const mobileSceneLength = 3200;
const mobileFrameInterval = 1000 / 30;
const lastScene = scenes.length - 1;
const clamp = (value: number, max = 1) => Math.min(max, Math.max(0, value));

export function GarlicJourneyHero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const currentScene = useRef(0);
  const scrollAnchor = useRef({ y: 0, progress: 0 });
  const ignoreScroll = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [compact, setCompact] = useState(false);

  const renderProgress = useCallback((value: number) => {
    const position = clamp(value, scenes.length);
    const index = Math.min(lastScene, Math.floor(position));
    const phase = position - index;
    progress.current = position;
    stage.current?.style.setProperty("--journey-position", String(position));
    stage.current?.style.setProperty("--phase", String(phase));
    stage.current?.style.setProperty("--split", String(clamp((phase - 0.26) / 0.63)));
    if (currentScene.current !== index) {
      currentScene.current = index;
      setCurrent(index);
    }
  }, []);

  useEffect(() => {
    const mobile = window.matchMedia(mobileQuery).matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const lowPower = Boolean(
      connection?.saveData ||
      (!mobile && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2),
    );
    if (lowPower && section.current) {
      section.current.dataset["compact"] = "true";
      setCompact(true);
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      setReducedMotion(motion.matches);
      if (motion.matches) setPlaying(false);
    };
    updateMotion();
    if (!lowPower && !motion.matches && mobile) {
      setPlaying(true);
    }
    motion.addEventListener("change", updateMotion);
    const target = stage.current;
    if (!("IntersectionObserver" in window)) {
      setIsInView(true);
      return () => motion.removeEventListener("change", updateMotion);
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.15 },
    );
    if (target) observer.observe(target);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia(desktopQuery);
    let frame = 0;
    const syncScroll = () => {
      frame = 0;
      const root = section.current;
      const pinned = stage.current;
      if (!root || !pinned || !desktop.matches || root.dataset["compact"] === "true") return;
      const y = window.scrollY;
      if (ignoreScroll.current !== null && Math.abs(y - ignoreScroll.current) < 2) {
        ignoreScroll.current = null;
        return;
      }
      ignoreScroll.current = null;
      setPlaying(false);
      const start = y + root.getBoundingClientRect().top;
      const end = start + root.offsetHeight - pinned.offsetHeight;
      const anchor = scrollAnchor.current;
      const fraction =
        y >= anchor.y
          ? anchor.progress +
            (scenes.length - anchor.progress) * clamp((y - anchor.y) / Math.max(1, end - anchor.y))
          : anchor.progress * clamp((y - start) / Math.max(1, anchor.y - start));
      renderProgress(y <= start ? 0 : y >= end ? scenes.length : fraction);
    };
    const queueScroll = () => {
      if (!frame) frame = requestAnimationFrame(syncScroll);
    };
    if (section.current)
      scrollAnchor.current = {
        y: window.scrollY + section.current.getBoundingClientRect().top,
        progress: 0,
      };
    syncScroll();
    window.addEventListener("scroll", queueScroll, { passive: true });
    desktop.addEventListener("change", queueScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueScroll);
      desktop.removeEventListener("change", queueScroll);
    };
  }, [renderProgress]);

  useEffect(() => {
    if (!playing || !isInView || reducedMotion) return;
    const mobile = window.matchMedia(mobileQuery).matches;
    const duration = mobile ? mobileSceneLength : sceneLength;
    let frame = 0;
    let previous: number | undefined;
    const tick = (time: number) => {
      const elapsed = previous === undefined ? 0 : time - previous;
      const vehicleScene = currentScene.current === 1 || currentScene.current === lastScene;
      if (mobile && !vehicleScene && previous !== undefined && elapsed + 1 < mobileFrameInterval) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const next = progress.current + Math.min(elapsed, mobile ? 100 : 48) / duration;
      previous = time;
      renderProgress(next);
      if (!mobile) scrollAnchor.current = { y: window.scrollY, progress: progress.current };
      if (next >= scenes.length) setPlaying(false);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, playing, reducedMotion, renderProgress]);

  const chooseScene = (index: number) => {
    const root = section.current;
    const pinned = stage.current;
    const position = clamp(index, lastScene) + (reducedMotion ? 0.95 : 0.12);
    setPlaying(false);
    renderProgress(position);
    if (root && pinned && !compact && window.matchMedia(desktopQuery).matches) {
      const start = root.getBoundingClientRect().top + window.scrollY;
      const y = start + (root.offsetHeight - pinned.offsetHeight) * (position / scenes.length);
      scrollAnchor.current = { y, progress: position };
      ignoreScroll.current = y;
      window.scrollTo({ top: y, behavior: "instant" });
    } else if (reducedMotion || compact || (index !== 1 && index !== lastScene)) {
      renderProgress(Math.floor(position) + 0.92);
    }
  };

  const togglePlayback = () => {
    if (reducedMotion || compact) return;
    if (!playing && progress.current >= scenes.length) chooseScene(0);
    setPlaying(!playing);
  };

  const skip = () => {
    setPlaying(false);
    renderProgress(scenes.length);
    const story = document.getElementById("story");
    if (!story) return;
    const heading = story.querySelector<HTMLElement>("h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    const headerHeight =
      document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
    window.scrollTo({
      top: window.scrollY + story.getBoundingClientRect().top - headerHeight,
      behavior: "instant",
    });
  };

  return (
    <section ref={section} className="garlic-journey" aria-label="Red garlic journey">
      <div
        ref={stage}
        className="garlic-journey-stage"
        data-current={current}
        onTouchStart={(event) => {
          if ((event.target as Element).closest("a,button")) return;
          const touch = event.touches[0];
          if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const touch = event.changedTouches[0];
          touchStart.current = null;
          if (!start || !touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.45)
            chooseScene(current + (dx > 0 ? -1 : 1));
        }}
      >
        <div className="garlic-journey-film">
          {scenes.map(
            (scene, index) =>
              Math.abs(index - current) <= 1 &&
              (index === 0 || index <= current || isInView) && (
                <GarlicJourneyScene key={scene.label} index={index} active={index === current} />
              ),
          )}
        </div>
        <div className="garlic-journey-scrim" />
        <div className="wrap garlic-journey-layout">
          <div className="garlic-journey-copy">
            <span className="garlic-journey-kicker">{scenes[current]?.label}</span>
            <h1 className={current === 0 ? "garlic-journey-title" : "sr-only"}>
              {scenes[0].title}
            </h1>
            {current !== 0 && (
              <h2 key={current} className="garlic-journey-title">
                {scenes[current]?.title}
              </h2>
            )}
            <p key={`copy-${current}`}>{scenes[current]?.copy}</p>
            <div className="garlic-journey-actions">
              <Link to="/products">Explore Our Products</Link>
              <Link to="/contact">Request Bulk Inquiry</Link>
            </div>
          </div>
          <div className="garlic-journey-controls">
            {!reducedMotion && !compact && (
              <button type="button" className="garlic-journey-play" onClick={togglePlayback}>
                {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                {playing ? "Pause film" : "Play film"}
              </button>
            )}
            <button type="button" className="garlic-journey-skip" onClick={skip}>
              Skip animation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
