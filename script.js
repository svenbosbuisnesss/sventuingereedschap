const button = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#hoofdnavigatie');

button.addEventListener('click', () => {
  const isOpen = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  button.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}));

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.set('.hero-line', { yPercent: 110, opacity: 0 });
  gsap.set('.hero .eyebrow, .hero .intro, .hero .button', { y: 18, opacity: 0 });
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .to('.hero .eyebrow', { y: 0, opacity: 1, duration: .5 })
    .to('.hero-line', { yPercent: 0, opacity: 1, duration: .9, stagger: .13 }, '-=.15')
    .to('.hero .intro, .hero .button', { y: 0, opacity: 1, duration: .6, stagger: .1 }, '-=.35');

  ScrollTrigger.matchMedia({
    '(min-width: 700px)': () => {
      gsap.to('.material-visual', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.material-story', start: 'top bottom', end: 'bottom top', scrub: true } });
      ScrollTrigger.create({ trigger: '.material-story', start: 'top top', end: 'bottom bottom', pin: '.material-visual', pinSpacing: false });
    }
  });

  gsap.from('.feature', { y: 28, opacity: 0, stagger: .18, duration: .65, ease: 'power2.out', scrollTrigger: { trigger: '.feature-list', start: 'top 76%' } });
  gsap.from('.product-card', { y: 42, opacity: 0, stagger: .14, duration: .75, ease: 'power2.out', scrollTrigger: { trigger: '.product-grid', start: 'top 82%' } });
  gsap.to('.bundle-art', { yPercent: -7, ease: 'none', scrollTrigger: { trigger: '.bundle', start: 'top bottom', end: 'bottom top', scrub: true } });

  gsap.from('.section-heading > *', {
    y: 26, opacity: 0, duration: .72, stagger: .12, ease: 'power3.out',
    scrollTrigger: { trigger: '.section-heading', start: 'top 78%' }
  });

  gsap.from('.material-copy > .eyebrow, .material-copy > h2', {
    y: 26, opacity: 0, duration: .72, stagger: .12, ease: 'power3.out',
    scrollTrigger: { trigger: '.material-copy', start: 'top 75%' }
  });

  gsap.from('.bundle > div:first-child > *', {
    x: -30, opacity: 0, duration: .72, stagger: .1, ease: 'power3.out',
    scrollTrigger: { trigger: '.bundle', start: 'top 72%' }
  });

  gsap.from('.why > .eyebrow, .why > h2, .why-grid article', {
    y: 34, opacity: 0, duration: .7, stagger: .14, ease: 'power3.out',
    scrollTrigger: { trigger: '.why', start: 'top 72%' }
  });

  ['.about', '.contact', 'footer'].forEach((section) => {
    gsap.from(`${section} > *`, {
      y: 26, opacity: 0, duration: .7, stagger: .13, ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%' }
    });
  });

  gsap.to('.product-image span', {
    y: -16, ease: 'none', stagger: .1,
    scrollTrigger: { trigger: '.product-grid', start: 'top bottom', end: 'bottom top', scrub: true }
  });
}
