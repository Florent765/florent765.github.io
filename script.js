const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
let savedTheme;
try { savedTheme = localStorage.getItem('florent-theme'); } catch {}
function setTheme(theme) {
  root.dataset.theme = theme;
  const next = theme === 'dark' ? 'light' : 'dark';
  themeButton.setAttribute('aria-label', `Switch to ${next} theme`);
  themeButton.title = `Switch to ${next} theme`;
}
setTheme(savedTheme || 'dark');
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('florent-theme', theme); } catch {}
});
document.querySelector('#year').textContent = new Date().getFullYear();
const links = [...document.querySelectorAll('nav a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const active = links.find(link => link.hash === `#${entry.target.id}`);
      if (!active) continue;
      links.forEach(link => link.removeAttribute('aria-current'));
      active.setAttribute('aria-current', 'location');
    }
  }, { rootMargin: '-5% 0px -65% 0px', threshold: 0 });
  links.forEach(link => observer.observe(document.querySelector(link.hash)));
}
