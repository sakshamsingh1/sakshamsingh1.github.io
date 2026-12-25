'use strict';

// Switch the site theme without changing the visitor's OS preference.
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  const root = document.documentElement;
  function applyTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }
  applyTheme(root.dataset.theme === 'dark');
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    applyTheme(dark);
    try { localStorage.setItem('site-theme', dark ? 'dark' : 'light'); }
    catch (_) { /* The toggle still works when storage is unavailable. */ }
  });
}

// Hover and keyboard focus animate concepts; taps play them briefly too.
for (const visual of document.querySelectorAll('.research-visual')) {
  let stopAnimation;
  visual.addEventListener('click', () => {
    window.clearTimeout(stopAnimation);
    visual.classList.add('is-playing');
    stopAnimation = window.setTimeout(() => visual.classList.remove('is-playing'), 8000);
  });
}

// One fixed photo frame, switched manually with accessible icon buttons.
const portraitChoices = document.getElementById('portrait-choices');
if (portraitChoices) {
  const buttons = [...portraitChoices.querySelectorAll('button')];
  const caption = document.getElementById('portrait-caption');
  function selectPortrait(button, focus = false) {
    for (const candidate of buttons) {
      const selected = candidate === button;
      candidate.setAttribute('aria-pressed', String(selected));
      document.getElementById(candidate.getAttribute('aria-controls')).hidden = !selected;
    }
    caption.textContent = button.dataset.caption;
    if (focus) button.focus();
  }
  if (buttons.length) {
    portraitChoices.hidden = false;
    for (const button of buttons) {
      button.addEventListener('click', () => selectPortrait(button));
      button.addEventListener('keydown', event => {
        const index = buttons.indexOf(button);
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
        else if (event.key === 'ArrowLeft') next = (index + buttons.length - 1) % buttons.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = buttons.length - 1;
        else return;
        event.preventDefault();
        selectPortrait(buttons[next], true);
      });
    }
  }
}

// Keep all content available when JavaScript is disabled.
const tablist = document.getElementById('employer-tabs');
if (tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  function selectEmployer(tab, focus = false) {
    for (const candidate of tabs) {
      const selected = candidate === tab;
      candidate.setAttribute('aria-selected', String(selected));
      candidate.tabIndex = selected ? 0 : -1;
      document.getElementById(candidate.getAttribute('aria-controls')).hidden = !selected;
    }
    if (focus) {
      tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  if (tabs.length) {
    tablist.hidden = false;
    tablist.closest('.experience-layout').classList.add('is-enhanced');
    tablist.setAttribute('aria-orientation', 'horizontal');
    selectEmployer(tabs[0]);
    for (const tab of tabs) {
      tab.addEventListener('click', () => selectEmployer(tab));
      tab.addEventListener('keydown', event => {
        const index = tabs.indexOf(tab);
        const forward = 'ArrowRight';
        const backward = 'ArrowLeft';
        let next;
        if (event.key === forward) next = (index + 1) % tabs.length;
        else if (event.key === backward) next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        selectEmployer(tabs[next], true);
      });
    }
  }
}

const filters = document.querySelector('.publication-filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('button')];
  const papers = [...document.querySelectorAll('.publication')];
  const count = document.getElementById('publication-count');

  function filterPublications(mode) {
    let visible = 0;
    for (const paper of papers) {
      paper.hidden = paper.dataset.contribution !== mode;
      if (!paper.hidden) visible++;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === mode));
    count.textContent = `${visible} ${mode} publications`;
  }

  // A linked paper must remain reachable after switching the filter.
  function revealLinkedPaper() {
    const paper = papers.find(item => `#${item.id}` === window.location.hash);
    if (paper && paper.hidden) {
      filterPublications(paper.dataset.contribution);
      paper.scrollIntoView({ block: 'start' });
    }
  }

  filters.hidden = false;
  filterPublications('lead');
  revealLinkedPaper();
  for (const button of buttons) button.addEventListener('click', () => filterPublications(button.dataset.filter));
  window.addEventListener('hashchange', revealLinkedPaper);
}

// Keep the small navigation cue in step with the section being read.
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of links) {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  for (const link of links) {
    const section = document.getElementById(link.getAttribute('href').slice(1));
    if (section) observer.observe(section);
  }
}
