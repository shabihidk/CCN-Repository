import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Slide1_Intro from "./components/slides/Slide1_Intro.jsx";
import Slide2_Introduction from "./components/slides/Slide2_Introduction.jsx";
import Slide3_BiologicalDeadline from "./components/slides/Slide3_BiologicalDeadline.jsx";
import Slide4_NetworkFundamentals from "./components/slides/Slide4_NetworkFundamentals.jsx";
import Slide5_NodalDelay from "./components/slides/Slide5_NodalDelay.jsx";
import Slide6_TransportLayer from "./components/slides/Slide6_TransportLayer.jsx";
import Slide7_SoftwareWorkarounds from "./components/slides/Slide7_SoftwareWorkarounds.jsx";
import Slide8_PerceptualWorkarounds from "./components/slides/Slide8_PerceptualWorkarounds.jsx";
import Slide9_Infrastructure from "./components/slides/Slide9_Infrastructure.jsx";
import Slide10_Future from "./components/slides/Slide10_Future.jsx";
import Slide11_Conclusion from "./components/slides/Slide11_Conclusion.jsx";

const SLIDES = [
  Slide1_Intro,
  Slide2_Introduction,
  Slide3_BiologicalDeadline,
  Slide4_NetworkFundamentals,
  Slide5_NodalDelay,
  Slide6_TransportLayer,
  Slide7_SoftwareWorkarounds,
  Slide8_PerceptualWorkarounds,
  Slide9_Infrastructure,
  Slide10_Future,
  Slide11_Conclusion,
];

const slideSpring = { type: "spring", damping: 20, stiffness: 100 };

function shouldIgnoreKeydownForInteractiveTarget(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return false;
  if (target.closest("[contenteditable='true']")) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

export default function App() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      if (shouldIgnoreKeydownForInteractiveTarget(event)) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSlideIndex((i) => Math.min(i + 1, SLIDES.length - 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSlideIndex((i) => Math.max(i - 1, 0));
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const SlideComponent = SLIDES[slideIndex];

  return (
    <div className="relative flex h-screen min-h-0 w-screen flex-col overflow-hidden bg-[#0a0a0a] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_38%,rgba(55,90,140,0.12),transparent_62%)]"
      />

      <main className="relative z-10 min-h-0 w-full flex-1 p-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIndex}
            className="h-full min-h-0 w-full"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={slideSpring}
          >
            <SlideComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer
        className="relative z-10 flex max-w-full shrink-0 flex-wrap justify-center gap-1 px-4 pb-4 pt-1"
        aria-label="Slide progress"
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === slideIndex ? "true" : undefined}
            onClick={() => setSlideIndex(i)}
            className={[
              "h-1 w-1 shrink-0 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]",
              i === slideIndex ? "bg-white" : "bg-white/20 hover:bg-white/35",
            ].join(" ")}
          />
        ))}
      </footer>
    </div>
  );
}
