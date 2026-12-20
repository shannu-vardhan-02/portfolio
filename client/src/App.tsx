import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Preloader } from "@/components/Preloader";
import { Navbar, type NavSectionId } from "@/components/Navbar";
import { CursorFollower } from "@/components/CursorFollower";
import { SocialRail } from "@/components/SocialRail";
import { HeroSection } from "@/components/HeroSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsExplorer } from "@/components/SkillsExplorer";
import { BackgroundSection } from "@/components/BackgroundSection";
import { PersonalSpaceSection } from "@/components/PersonalSpaceSection";
import { ContactSection } from "@/components/ContactSection";
import { PROFILE } from "@/data/portfolio";

const KoiPondBackground = lazy(() =>
  import("@/components/KoiPondBackground").then((m) => ({
    default: m.KoiPondBackground,
  }))
);

const SECTION_IDS: NavSectionId[] = [
  "hero",
  "craft",
  "projects",
  "skills",
  "background",
  "life",
  "contact",
];

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [fishActive, setFishActive] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem("portfolio-theme") !== "light";
    } catch {
      return true;
    }
  });
  const [pondEnabled, setPondEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState<NavSectionId>("hero");

  const handlePreloaderReady = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#131416" : "#f6f1e6");
    }
    try {
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  // Activate koi swimming in from off-screen edges right after the signature completes (~3.45s)
  useEffect(() => {
    if (isLoading) return;
    const timer = setTimeout(() => {
      setFishActive(true);
    }, 3450);
    return () => clearTimeout(timer);
  }, [isLoading]);

  // Lock background scrolling during preloader so page opens right at the top hero
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          }
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0.05 }
      );

      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const ready = !isLoading;

  return (
    <MotionConfig reducedMotion="user">
      <Preloader visible={isLoading} onReady={handlePreloaderReady} />

      {ready && (
        <Suspense fallback={null}>
          <KoiPondBackground
            isDark={isDark}
            enabled={pondEnabled}
            fishActive={fishActive}
          />
        </Suspense>
      )}

      <div className="relative z-10 min-h-svh text-[var(--ink)]">
        <CursorFollower />
        <SocialRail ready={ready} />
        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          pondEnabled={pondEnabled}
          ready={ready}
          onToggleTheme={() => setIsDark((d) => !d)}
          onTogglePond={() => setPondEnabled((p) => !p)}
        />

        <main>
          <HeroSection isDark={isDark} ready={ready} />
          <CapabilitiesSection />
          <ProjectsSection />
          <SkillsExplorer />
          <BackgroundSection />
          <PersonalSpaceSection />
          <ContactSection />
        </main>

        <footer className="border-t border-[var(--border)] bg-[var(--surface)]/55 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-[var(--ink-subtle)] sm:px-10">
            <span className="font-mono">
              © {new Date().getFullYear()} {PROFILE.fullName}
            </span>
            <span className="font-mono">
              Click anywhere on the pond to create ripples
            </span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
