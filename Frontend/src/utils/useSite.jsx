import { useEffect } from 'react';

// Opening logo reveal and a thin scroll-progress line.
export function useSite() {
  useEffect(() => {
    let intro = null, t = 0;
    let seen = false;
    try { seen = sessionStorage.getItem("hungryto:intro") === "1"; sessionStorage.setItem("hungryto:intro", "1"); } catch {}
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduce) {
      intro = document.createElement("div");
      intro.className = "intro";
      const logo = document.createElement("img");
      logo.src = "/hungryto-logo.png"; logo.alt = "HungryTo";
      intro.append(logo); document.body.append(intro);
      t = setTimeout(() => intro.remove(), 1500);
    }

    const prog = document.createElement("div");
    prog.className = "prog"; document.body.append(prog);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      });
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => { clearTimeout(t); cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); prog.remove(); intro && intro.remove(); };
  }, []);
}
