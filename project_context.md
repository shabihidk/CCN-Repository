# Project Context: Low-Latency Networking Presentation (React)

## 1. Core Objective
Build a modular, interactive presentation slide deck using React. The topic is "Cheating Physics: Low-Latency Networking for AR/VR & Gaming" for a university-level Computer Communication Networks (CCN) course. 

The presentation must prioritize clean, technical explanations, smooth slide transitions, and embedded interactive React components that visualize networking concepts (like latency, jitter, and predictive tracking).

## 2. Tech Stack & Dependencies
* **Framework:** React (via Create React App or Vite)
* **Styling:** Tailwind CSS (Strictly use Tailwind utility classes; avoid custom CSS files unless absolutely necessary). Theme should be Dark Mode (slate/gray/blue palettes).
* **Animations/Transitions:** `framer-motion` (for slide transitions and interactive element animations).
* **Icons:** `lucide-react`.

## 3. Architecture & File Structure
The project must follow a strict modular structure. Do not put all slides into one file.
* `/src/App.jsx`: The main engine. Handles the slide array, keyboard navigation (Arrow keys), and progress indicator.
* `/src/components/slides/`: Directory containing individual slide components (e.g., `Slide1_Intro.jsx`, `Slide2_Definitions.jsx`).
* `/src/components/interactive/`: Directory containing standalone interactive visualizers (e.g., `PredictiveTrackingDemo.jsx`, `LatencyVisualizer.jsx`).
* `/src/components/ui/`: Reusable small components (e.g., stylized buttons, custom sliders, layout wrappers).

## 4. Development Rules & Guidelines
* **State Management:** Keep presentation state (current slide index) in `App.jsx`. Keep interactive component state (e.g., user-adjusted ping sliders) localized strictly within the specific interactive component.
* **Responsiveness:** Slides should be centered and scale nicely on a 16:9 desktop display. Mobile responsiveness is a low priority, but the layout should not break if the window is resized.
* **Code Quality:** Use functional components and modern React Hooks (`useState`, `useEffect`). Add brief, descriptive comments above complex animation logic or network simulation math.
* **Error Handling:** Ensure that adjusting sliders in interactive components does not crash the app or inadvertently trigger a slide change.

## 5. Agentic AI Verification Checklist
*Before completing any prompt, the AI must verify:*
- [ ] Is the new code placed in the correct directory according to the architecture?
- [ ] Are Tailwind classes used correctly for a consistent dark theme?
- [ ] Does the slide deck still navigate smoothly via keyboard?
- [ ] Have I avoided external image links and instead used code/CSS/Framer Motion to build visualizers?


## 6. Give me a short summary of what you did at the end.