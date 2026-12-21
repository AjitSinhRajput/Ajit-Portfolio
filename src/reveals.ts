// Content starts visible for non-scripted visits, search and fragment links.
export function installReveals() {
  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const running = new Set<Animation>();
  const ease = "cubic-bezier(.19,.85,.24,1)";
  function play(
    target: Element,
    frames: Keyframe[],
    duration: number,
    delay = 0,
  ) {
    const animation = target.animate(frames, {
      duration,
      delay,
      easing: ease,
      fill: "backwards",
    });
    running.add(animation);
    animation.onfinish = animation.oncancel = () => running.delete(animation);
  }
  function revealArt(art: Element) {
    const svg = art.querySelector("svg");
    if (!svg) return;
    // Detail artwork may already be painted. Keep the shapes visible throughout.
    const detail = art.closest(".story") !== null;
    play(
      svg,
      [
        { scale: detail ? ".96" : ".8", rotate: detail ? "-2deg" : "-10deg" },
        { scale: "1", rotate: "0deg" },
      ],
      1300,
    );
    // Animate the geometry separately from the hover transform.
    svg.querySelectorAll(":scope > path").forEach((line, i) => {
      play(
        line,
        [{ strokeDashoffset: detail ? 0.32 : 1 }, { strokeDashoffset: 0 }],
        1150,
        140 + i * 12,
      );
    });
    svg.querySelectorAll(":scope > g").forEach((layer, i) => {
      play(
        layer,
        [
          { opacity: detail ? 0.65 : 0, translate: detail ? "0 -18px" : "0 -90px" },
          { opacity: 1, translate: detail ? "0 2px" : "0 7px", offset: 0.78 },
          { opacity: 1, translate: "0 0" },
        ],
        930,
        100 + i * 175,
      );
    });
    svg.querySelectorAll(":scope > rect").forEach((ring, i) => {
      play(
        ring,
        [
          {
            opacity: detail ? 0.7 : 0,
            rotate: detail ? "-14deg" : "-65deg",
            scale: detail ? ".95" : ".55",
          },
          { opacity: 1, rotate: "0deg", scale: "1" },
        ],
        1050,
        140 + i * 22,
      );
    });
  }
  function lift(el: Element, delay = 0) {
    play(
      el,
      [
        { opacity: 0, translate: "0 48px" },
        { opacity: 1, translate: "0 0" },
      ],
      840,
      delay,
    );
  }
  const pending = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target;
        if (!entry.isIntersecting || !pending.delete(el)) continue;
        observer.unobserve(el);
        el.classList.remove("awaiting-reveal");
        if (reduced.matches || el.matches(":focus-within")) continue;
        if (el.matches(".art")) {
          revealArt(el);
        } else if (el.matches(".case, .workflow ol")) {
          // A transformed link row would confine the card link to that row.
          el.querySelectorAll(":scope > :not(.case-links)").forEach((child, i) =>
            lift(child, 70 + i * 100),
          );
        } else if (el.matches(".feature")) {
          play(
            el,
            [
              { opacity: 0.08, scale: ".91", translate: "0 72px" },
              { opacity: 1, scale: "1", translate: "0 0" },
            ],
            1000,
          );
        } else {
          lift(
            el,
            el.matches(".skill-grid article") && innerWidth > 900
              ? (Array.from(el.parentElement!.children).indexOf(el) % 3) * 95
              : 0,
          );
        }
      }
    },
    { rootMargin: "0px 0px -68px 0px" },
  );
  document
    .querySelectorAll(
      "section:not(.home) > h2, .feature, .art, .case, .timeline-item, .workflow-intro, .workflow ol, .skill-grid article, .about-content, .proof-card, .chapter, .credits, .contact-panel, .contact form, .footer-main",
    )
    .forEach((el) => {
      if (reduced.matches) return;
      if (el.matches(".story .art")) {
        pending.add(el);
        observer.observe(el);
        return;
      }
      if (el.getBoundingClientRect().top < innerHeight) return;
      pending.add(el);
      el.classList.add("awaiting-reveal");
      observer.observe(el);
    });
  function finish() {
    observer.disconnect();
    pending.forEach((el) => el.classList.remove("awaiting-reveal"));
    pending.clear();
    running.forEach((animation) => animation.cancel());
  }
  function onFocus(e: FocusEvent) {
    if (e.target instanceof Element && e.target.matches(":focus-visible"))
      finish();
  }
  document.addEventListener("focusin", onFocus);
  reduced.addEventListener("change", finish);
  window.addEventListener("beforeprint", finish);
  return () => {
    finish();
    reduced.removeEventListener("change", finish);
    document.removeEventListener("focusin", onFocus);
    window.removeEventListener("beforeprint", finish);
  };
}
