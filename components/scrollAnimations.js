// Scroll animation for every block on the page. Each kind of content moves its own way.
// Text uses opacity (not autoAlpha) so links stay keyboard reachable and readable by screen readers.
import gsap from 'gsap';

const MOTION = '(prefers-reduced-motion: no-preference)';
const WIDE = '(prefers-reduced-motion: no-preference) and (min-width: 62.01rem)';

const all = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// Plays as the trigger scrolls in, rewinds when it scrolls back out the bottom.
// clamp() keeps the start reachable for blocks at the very end of the page.
const reveal = (trigger, start = 'clamp(top 88%)') =>
  gsap.timeline({
    defaults: { ease: 'power3.out', duration: 0.7 },
    scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' },
  });

const hidden = (extra) => ({ opacity: 0, ...extra });

export function scrollAnimations() {
  const mm = gsap.matchMedia();

  mm.add({ motion: MOTION, wide: WIDE }, (context) => {
    const { motion, wide } = context.conditions;
    if (!motion) return;
    // sideways on big screens, upwards on phones
    const side = (x) => (wide ? { x } : { y: 30 });

    // Reading progress bar in the header
    gsap.fromTo(
      '.progress',
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } },
    );

    // Hero: words and photo leave at different speeds
    const leave = { ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } };
    if (wide) {
      gsap.to('.hero-text', { y: -110, opacity: 0.2, ...leave });
      gsap.to('.hero-photo', { y: 90, ...leave });
    } else {
      gsap.to('.hero-photo', { y: 40, ...leave });
      gsap.to('.hero-text', { y: -30, ...leave });
    }

    // Numbers rise one by one
    reveal('.stats').from('.stats li', hidden({ y: 40, stagger: 0.12 }));

    // Section headings rise out of a mask
    all('.title').forEach((el) => {
      reveal(el.parentElement, 'clamp(top 80%)').fromTo(
        el,
        { clipPath: 'inset(0% 0% 100% 0%)', y: 70 },
        { clipPath: 'inset(-10% -5% -10% -5%)', y: 0, duration: 0.9 },
      );
    });

    // About statement: the two lines meet as you scroll
    all('.statement span').forEach((line, i) => {
      gsap.from(line, {
        ...(wide ? { xPercent: i ? 14 : -14 } : { y: 50 }),
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.statement', start: 'top 95%', end: 'top 55%', scrub: 0.5 },
      });
    });

    // Dot portrait prints from the bottom up. Timed, so whatever is on screen always finishes.
    reveal('.about-grid', 'clamp(top 85%)').fromTo(
      '.halftone',
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power2.inOut' },
    );

    // Objective lights up word by word
    all('.about-text p:not(.about-where)').forEach((p) => {
      reveal(p).from(all('.word', p), { opacity: 0.12, duration: 0.4, stagger: 0.025, ease: 'none' });
    });
    reveal('.about-where').from('.about-where', hidden(side(-40)));

    // Project panels and their text
    all('.project').forEach((card, i) => {
      const from = i % 2 ? 60 : -60;
      const art = card.querySelector('.art');
      const artTl = reveal(art, 'clamp(top 85%)');
      if (art.matches('.art-doctor')) {
        artTl.from(all('b', art), hidden({ scale: 0.3, y: 30, stagger: 0.12, ease: 'back.out(1.8)' }));
      } else if (art.matches('.art-student')) {
        artTl.from(all('span, i', art), hidden({ x: -30, stagger: 0.14, duration: 0.35 }));
      } else {
        artTl.from(all('span', art), { yPercent: 130, rotation: 6, duration: 0.9, ease: 'power4.out' });
      }

      const body = card.querySelector('.project-body');
      reveal(body)
        .from(all('h3, .context', body), hidden({ ...side(from), stagger: 0.08 }))
        .from(all('.chips li', body), hidden({ scale: 0.4, stagger: 0.06, duration: 0.4, ease: 'back.out(2)' }), '-=0.4')
        .from(all('.points li', body), hidden({ ...side(from), stagger: 0.1, duration: 0.5 }), '-=0.2');
      const actions = body.querySelector('.actions');
      if (actions) reveal(actions).from(actions, hidden({ y: 20 }));
    });

    // Service cards swing up
    reveal('.service-grid').from('.service', hidden({ y: 70, rotationX: -35, transformPerspective: 800, stagger: 0.12 }));

    // Toolkit: each group deals out its tiles
    all('.tool-group').forEach((group) => {
      reveal(group)
        .from(group.querySelector('h3'), hidden(side(-30)))
        .from(all('li', group), hidden({ y: 40, scale: 0.6, stagger: 0.08, ease: 'back.out(1.7)' }), 0.1);
    });

    // Experience: heading lines, then each step with its number
    reveal('.job')
      .from('.job', hidden({ y: 50 }))
      .from('.job h3, .job-role, .job-dates', hidden({ ...side(40), stagger: 0.08 }), 0.15);
    all('.job li').forEach((li) => {
      reveal(li, 'clamp(top 92%)')
        .from(li.querySelector('.step'), hidden({ scale: 0, ease: 'back.out(2.5)' }))
        .from(li.querySelector('p'), hidden(side(50)), 0.1);
    });

    // Education cards rise, then the score pops
    all('.edu').forEach((card, i) => {
      reveal(card)
        .from(card, hidden({ y: 60 }), i * 0.1)
        .from(card.querySelector('.edu-score'), hidden({ scale: 0.3, ease: 'back.out(2)' }), '-=0.2');
    });

    // Contact: the panel grows with the scroll, the details follow one by one
    gsap.from('.panel', {
      scale: 0.86,
      y: 60,
      ease: 'none',
      scrollTrigger: { trigger: '.contact', start: 'clamp(top 95%)', end: 'clamp(top 40%)', scrub: 0.4 },
    });
    reveal('.panel', 'clamp(top 80%)')
      .from('.panel h2', hidden({ y: 40 }))
      .from('.contact-lead', hidden({ y: 30 }), '-=0.45')
      .fromTo(
        '.contact-email',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(-10px -10px -10px -10px)', duration: 0.9 },
        '-=0.45',
      )
      .from('.contact-list li', hidden({ y: 24, stagger: 0.08 }), '-=0.5')
      .from('.contact .btn', hidden({ scale: 0.6, ease: 'back.out(2)' }), '-=0.4');
    reveal('.legal', 'clamp(top 99%)').from('.legal > *', hidden({ y: 16, stagger: 0.08 }));
  });

  return mm;
}
