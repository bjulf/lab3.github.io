// Highlight the current section in the table of contents while scrolling.
const links = [...document.querySelectorAll('.toc-links a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-12% 0px -65% 0px' });
links.forEach(link => {
  const section = document.querySelector(link.hash);
  if (section) observer.observe(section);
});
