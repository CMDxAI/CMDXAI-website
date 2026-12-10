// Home page: "Explore the platform" tabs + the clip for the selected module.
import { createClip, tabs } from './clip.js';

// The ten modules are static tabpanels in index.html (so crawlers read them); one clip player moves into the open panel.
const $ = id => document.getElementById(id);
const list = $('feature-tabs');
const panels = [...document.querySelectorAll('.feature-panel')];
const clipRoot = $('feature-clip');
const clip = createClip(clipRoot);
const mark = tabs(list, select);

function select(k) {
  mark(k);
  panels.forEach((p, i) => { p.hidden = i !== k; });
  panels[k].querySelector('h3').after(clipRoot);
  clip.show(panels[k].dataset.clip);
}
select(0);

// Header goes transparent while it sits over the violet hero, solid once the hero passes under it.
const header = document.querySelector('.site-header.over-hero');
const hero = document.querySelector('.hero');
const onScroll = () => header.classList.toggle('clear', hero.getBoundingClientRect().bottom > header.offsetHeight);
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();
