// The initial HTML contains the entire bibliography, including the preprint.
const root = document.documentElement;
const get = id => document.getElementById(id);
const theme = get('theme');
const preference = window.matchMedia('(prefers-color-scheme: dark)');

function setTheme(value) {
  const active = value ?? (preference.matches ? 'dark' : 'light');
  root.dataset.theme = active;
  const target = active === 'dark' ? 'light' : 'dark';
  theme.setAttribute('aria-label', `Switch to ${target} mode`);
  theme.querySelector('use').setAttribute('href', target === 'light' ? '#sun' : '#moon');
}
let savedTheme;
try { savedTheme = localStorage.getItem('shuqing-theme'); } catch { /* Storage is optional. */ }
setTheme(savedTheme);
theme.hidden = false;
preference.addEventListener('change', () => setTheme(savedTheme));
theme.addEventListener('click', () => {
  savedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(savedTheme);
  try { localStorage.setItem('shuqing-theme', savedTheme); } catch { /* Private browsing. */ }
});

const navigation = get('navigation');
const menu = get('nav-toggle');
const links = [...navigation.querySelectorAll('a')];
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
  navigation.classList.toggle('open', open);
}
menu.hidden = false;
root.classList.add('enhanced');
menu.addEventListener('click', () => {
  const opening = !navigation.classList.contains('open');
  toggleMenu(opening);
  if (opening) links[0].focus({preventScroll: true});
});
document.addEventListener('focusin', e => {
  if (navigation.classList.contains('open') && !navigation.contains(e.target) && !menu.contains(e.target)) {
    toggleMenu(false);
  }
});
document.addEventListener('click', e => {
  if (navigation.classList.contains('open') && !menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const sections = links.map(a => get(a.hash.slice(1)));
const page = document.body.dataset.page;
function highlightSection() {
  if (page !== 'home') return;
  const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  // Two short sections may share the last possible scroll position.
  const target = sections.findIndex(s => s.matches(':target') &&
    s.getBoundingClientRect().top >= 0 && s.getBoundingClientRect().top < window.innerHeight);
  const active = bottom ? (target >= 0 ? target : sections.length - 1) :
    sections.reduce((i, s, j) => s.getBoundingClientRect().top <= 130 ? j : i, 0);
  links.forEach((a, i) => {
    if (i === active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
if (page === 'home') {
  window.addEventListener('scroll', highlightSection, {passive: true});
  window.addEventListener('resize', highlightSection);
  window.addEventListener('hashchange', highlightSection);
}

if (get('publications')) initPublications();

function initPublications() {
  const papers = [...document.querySelectorAll('.paper')];
  const filters = document.querySelector('.filters');
  const buttons = [...filters.querySelectorAll('button')];
  const paperList = document.querySelector('.papers');
  function showPapers(filter) {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    paperList.classList.toggle('selected', filter === 'selected');
    let count = 0;
    for (const paper of papers) {
      paper.hidden = filter === 'selected' ? !paper.classList.contains('featured') : paper.dataset.kind !== filter;
      if (!paper.hidden) count++;
    }
    document.querySelector('.contribution').hidden = !paperList.querySelector('article:not([hidden]) sup');
    get('result-count').textContent = `${count} ${count === 1 ? 'paper' : 'papers'} shown`;
    highlightSection();
  }
  function revealLinkedPaper() {
    const paper = get(location.hash.slice(1));
    if (paper?.matches('.paper')) {
      if (paper.hidden) showPapers(paper.dataset.kind);
      paper.scrollIntoView();
    }
  }
  buttons.forEach(b => b.addEventListener('click', () => showPapers(b.dataset.filter)));
  filters.hidden = false;
  showPapers(page === 'home' ? 'selected' : 'published');
  revealLinkedPaper();
  window.addEventListener('hashchange', revealLinkedPaper);

  enableFigureViewer();
  enableCitations();
}

function enableFigureViewer() {
  const viewer = get('figure-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const stage = viewer.querySelector('.figure-stage');
  for (const link of document.querySelectorAll('.paper-figure')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      // Keep the direct image link available for opening the original in another tab.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector('img').cloneNode();
      get('figure-heading').textContent = link.dataset.paper + ', ' + link.querySelector('.figure-label').textContent;
      get('figure-description').textContent = image.alt;
      image.alt = '';
      image.loading = 'eager';
      stage.replaceChildren(image);
      viewer.showModal();
      stage.scrollLeft = 0;
    });
  }
  viewer.addEventListener('click', closeOnBackdrop);
}

function closeOnBackdrop(event) {
  const dialog = event.currentTarget;
  if (event.target !== dialog) return;
  const {left, top, right, bottom} = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
}

// Assemble citations from the visible title and author order so edits stay in sync.
function bibTeX(paper) {
  const {year, book, volume, pages, doi, eprint} = paper.dataset;
  const title = paper.querySelector('h3 a');
  const authors = paper.querySelector('.authors').textContent.replaceAll('*', '').split(', ');
  const fields = {
    title: '{' + title.textContent.replace('³', '$^3$') + '}',
    author: authors.join(' and '), booktitle: book, year, volume, pages, doi,
    eprint, archivePrefix: eprint ? 'arXiv' : undefined, url: title.href
  };
  const lines = Object.entries(fields).filter(([, value]) => value)
    .map(([name, value]) => '  ' + name + ' = {' + value + '}');
  const key = authors[0].split(' ').pop().toLowerCase() + year + paper.id.replaceAll('-', '');
  return '@' + (eprint ? 'misc' : 'inproceedings') + '{' + key + ',\n' + lines.join(',\n') + '\n}';
}

function enableCitations() {
  const citation = get('citation');
  const code = citation.querySelector('pre');
  const statusText = citation.querySelector('[role="status"]');
  if (typeof citation.showModal === 'function') {
    for (const button of document.querySelectorAll('.cite')) {
      button.hidden = false;
      button.addEventListener('click', () => {
        code.textContent = bibTeX(button.closest('article'));
        statusText.textContent = '';
        citation.showModal();
        code.scrollTop = 0;
      });
    }
  }
  citation.addEventListener('click', closeOnBackdrop);
  get('copy-bib').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      statusText.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusText.textContent = 'Text selected. Press Ctrl+C or ⌘C.';
    }
  });
}
