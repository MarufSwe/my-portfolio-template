// Light and dark mode. The first theme is set in the page head.
const root = document.documentElement;
const themeButton = document.querySelector('.theme');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', theme === 'dark');
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111210' : '#ffffff';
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

// The menu marks the section being read. At the very end of the page that is always the last one.
const links = document.querySelectorAll('nav a');
const sections = [...document.querySelectorAll('main > section')];
function markCurrent() {
  const atEnd = innerHeight + scrollY >= root.scrollHeight - 4;
  const reading = atEnd
    ? sections.at(-1)
    : sections.findLast((section) => section.getBoundingClientRect().top <= innerHeight * 0.45);
  links.forEach((link) => {
    if (link.hash === `#${reading?.id}`) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', markCurrent, { passive: true });
addEventListener('resize', markCurrent);
markCurrent();

// Copies the email address.
document.querySelectorAll('.copy').forEach((button) =>
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('marufseng@gmail.com');
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Not copied';
    }
    setTimeout(() => (button.textContent = 'Copy'), 2000);
  }),
);
