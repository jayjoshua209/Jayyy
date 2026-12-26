// Effects that follow the mouse. Mouse and trackpad only, and off when reduced motion is set.
// Scroll animations own y, yPercent, rotation and clip-path on the content, so these use
// their own wrappers or properties the scroll tweens leave alone.
import gsap from 'gsap';

const QUERY = '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)';

const follow = (el, prop, duration = 0.5) => gsap.quickTo(el, prop, { duration, ease: 'power3.out' });

export function cursorAnimations(root) {
  const mm = gsap.matchMedia();

  mm.add(QUERY, () => {
    const off = [];
    const on = (target, type, handler) => {
      target.addEventListener(type, handler, { passive: true });
      off.push(() => target.removeEventListener(type, handler));
    };
    const all = (selector) => Array.from(root.querySelectorAll(selector));

    // Pointer position inside an element, from -0.5 to 0.5
    const within = (e, el) => {
      const r = el.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5, r };
    };

    // 1. A dot and a trailing ring. The normal cursor stays.
    const dot = root.querySelector('.cursor-dot');
    const ring = root.querySelector('.cursor-ring');
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    const dotX = follow(dot, 'x', 0.08);
    const dotY = follow(dot, 'y', 0.08);
    const ringX = follow(ring, 'x', 0.45);
    const ringY = follow(ring, 'y', 0.45);
    const show = (visible) => root.classList.toggle('has-pointer', visible);
    on(window, 'pointermove', (e) => {
      show(true);
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      ring.classList.toggle('is-link', Boolean(e.target.closest?.('a, button')));
    });
    on(document.documentElement, 'pointerleave', () => show(false));

    // 2. Hero: name, photo and glow drift at different depths
    const hero = root.querySelector('.hero');
    const layers = [
      ['.depth-name', -14, -8],
      ['.depth-photo', 18, 8],
      ['.glow', 60, 40],
    ].map(([selector, dx, dy]) => {
      const el = root.querySelector(selector);
      return { x: follow(el, 'x', 0.9), y: follow(el, 'y', 0.9), dx, dy };
    });
    on(hero, 'pointermove', (e) => {
      const p = within(e, hero);
      layers.forEach((l) => {
        l.x(p.x * l.dx);
        // the photo only moves sideways, so its cut edge never lifts off the floor
        if (l.dx !== 18) l.y(p.y * l.dy);
      });
    });
    on(hero, 'pointerleave', () => layers.forEach((l) => (l.x(0), l.y(0))));

    // 3. Panels and the dot portrait tilt toward the pointer
    all('.art, .halftone').forEach((el) => {
      gsap.set(el, { transformPerspective: 700 });
      const rx = follow(el, 'rotationX');
      const ry = follow(el, 'rotationY');
      on(el, 'pointermove', (e) => {
        const p = within(e, el);
        rx(p.y * -10);
        ry(p.x * 10);
      });
      on(el, 'pointerleave', () => (rx(0), ry(0)));
    });

    // 4. A soft light follows the pointer across cards and rows
    all('.card').forEach((el) => {
      el.classList.add('spot');
      on(el, 'pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
      off.push(() => el.classList.remove('spot'));
    });

    // 5. Buttons and links lean toward the pointer
    all('.btn, .nav-cta, .logo, .contact-email, .contact-list a, .legal a').forEach((el) => {
      const x = follow(el, 'x', 0.35);
      const y = follow(el, 'y', 0.35);
      on(el, 'pointermove', (e) => {
        const p = within(e, el);
        x(p.x * Math.min(p.r.width * 0.2, 18));
        y(p.y * 10);
      });
      on(el, 'pointerleave', () => (x(0), y(0)));
    });

    // 6. Words and tags swell as the pointer reaches them
    all('.tool, .chips li, .edu-score strong').forEach((el) => {
      const grow = (to) => gsap.to(el, { scale: to, duration: 0.35, ease: 'back.out(2.5)', overwrite: 'auto' });
      on(el, 'pointerenter', () => grow(1.14));
      on(el, 'pointerleave', () => grow(1));
    });

    return () => {
      show(false);
      off.forEach((remove) => remove());
    };
  });

  return mm;
}
