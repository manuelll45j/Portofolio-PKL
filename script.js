/* NAV MENU TOGGLE (mobile) */
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  if (nav.style.display === 'flex' || nav.style.display === 'block') {
    nav.style.display = 'none';
  } else {
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.gap = '8px';
  }
});

/* SCROLL REVEAL FOR SECTIONS */
const sections = document.querySelectorAll('.section');
const revealOnScroll = () => {
  const trigger = window.innerHeight * 0.82;
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) sec.classList.add('show');
  });
};
window.addEventListener('load', revealOnScroll);
window.addEventListener('scroll', revealOnScroll);

/* NAV LINK ACTIVE HIGHLIGHT */
const navLinks = document.querySelectorAll('.nav-link');
const sectionList = Array.from(document.querySelectorAll('section'));

function updateActiveLink() {
  let currentId = sectionList[0].id || '';
  sectionList.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top <= 120) currentId = section.id;
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}
window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

/* SMOOTH SCROLL FOR NAV LINKS (ensures mobile menu auto-closes) */
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // close mobile nav after click
    if (window.innerWidth < 700) {
      nav.style.display = 'none';
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
});
