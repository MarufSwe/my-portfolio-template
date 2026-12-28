// Light and dark mode. The first theme is set in the page head.
const root = document.documentElement;
const themeButton = document.querySelector('.theme');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', theme === 'dark');
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0b0e14' : '#0f1a33';
}
setTheme(root.dataset.theme);
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Private browsing: the choice lasts for this visit only.
  }
});

// Mobile menu.
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// The menu marks the section being read.
const current = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const link = nav.querySelector(`a[href="#${target.id}"]`);
      if (isIntersecting) link?.setAttribute('aria-current', 'true');
      else link?.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-45% 0px -50%' },
);
document.querySelectorAll('main > section').forEach((section) => current.observe(section));

// Blocks rise in once, as they are reached.
const rising = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('seen');
      rising.unobserve(target);
    }
  },
  { rootMargin: '0px 0px -8%' },
);
document
  .querySelectorAll('.about > *, .four li, .card, .jobs > li, .design, .group')
  .forEach((block) => {
    block.classList.add('rise');
    rising.observe(block);
  });

// Copies the email address.
const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('marufseng@gmail.com');
    copy.textContent = 'Copied';
  } catch {
    copy.textContent = 'Not copied';
  }
  setTimeout(() => (copy.textContent = 'Copy'), 2000);
});
