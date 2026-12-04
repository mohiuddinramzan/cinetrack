export function applyTheme(pref = (localStorage.getItem('theme') || 'system')) {
  const dark = pref === 'dark' || (pref === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
export function setTheme(p) { localStorage.setItem('theme', p); applyTheme(p); }
export const getTheme = () => localStorage.getItem('theme') || 'system';
