// NovaDent - mobil menü ve dinamik yıl
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (button && nav) {
    button.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(opened));
      button.setAttribute('aria-label', opened ? 'Menüyü kapat' : 'Menüyü aç');
      button.textContent = opened ? '×' : '☰';
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Menüyü aç');
        button.textContent = '☰';
      });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
