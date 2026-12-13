const nav = document.querySelector('#navigation');
const menu = document.querySelector('.menu');
const narrow = matchMedia('(max-width: 48rem)');

function setMenu(open) {
  nav.classList.toggle('visible', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menu.hidden = false;
menu.closest('header').classList.add('menu-ready');
menu.addEventListener('click', () => {
  const opening = !nav.classList.contains('visible');
  setMenu(opening);
  if (opening) nav.querySelector('a').focus({ preventScroll: true });
});
narrow.addEventListener('change', () => setMenu(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('visible')) {
    setMenu(false);
    menu.focus();
  }
});

const sectionLinks = [...nav.querySelectorAll('a'), document.querySelector('.contact-link')];
const sections = sectionLinks.map(link => document.querySelector(link.hash));
let current = -1;
function updateNavigation() {
  const line = window.innerHeight * .34;
  let active = sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) active = sections.length - 1;
  if (active === current) return;
  sectionLinks[current]?.removeAttribute('aria-current');
  sectionLinks[active]?.setAttribute('aria-current', 'location');
  current = active;
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

// Without dialog support the entire project collection remains readable inline.
const work = document.querySelector('#work');
const switchView = document.querySelector('.work-switch');
const dialog = document.querySelector('#project-dialog');
const dialogBody = dialog.querySelector('.dialog-body');

if (typeof dialog.showModal === 'function') {
  for (const project of work.children) {
    const trigger = document.createElement('button');
    trigger.className = 'open-project';
    trigger.setAttribute('aria-label', 'View ' + project.querySelector('h3').textContent + ' details');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.innerHTML = '<span class="round"><svg class="icon" aria-hidden="true"><use href="#plus"/></svg></span>';
    trigger.addEventListener('click', () => {
      const content = [...project.querySelectorAll('.cover, .caption, .details')];
      dialogBody.replaceChildren(...content.map(element => element.cloneNode(true)));
      dialogBody.querySelector('h3').id = 'project-title';
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    project.append(trigger);
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  work.classList.add('interactive', 'featured');
  switchView.hidden = false;
  switchView.addEventListener('click', () => {
    const showAll = work.classList.toggle('index');
    work.classList.toggle('featured', !showAll);
    document.querySelector('#work-title').textContent = showAll ? 'All projects' : 'Selected work';
    switchView.querySelector('span').textContent = showAll ? 'Featured' : 'All projects';
    switchView.querySelector('use').setAttribute('href', showAll ? '#grid' : '#list');
    updateNavigation();
  });
}

const localTime = document.querySelector('#local-time');
const pacific = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit', timeZoneName: 'short'
});
function tick() {
  const now = new Date();
  localTime.textContent = pacific.format(now);
  localTime.dateTime = now.toISOString();
  document.querySelector('#year').textContent = now.getFullYear();
  setTimeout(tick, 60000 - now.getTime() % 60000);
}
tick();
localTime.parentElement.hidden = false;

const copy = document.querySelector('.copy');
const address = document.querySelector('.email a');
const feedback = document.querySelector('.feedback');
let resetCopy;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(resetCopy);
    try {
      await navigator.clipboard.writeText(address.textContent);
      copy.querySelector('use').setAttribute('href', '#check');
      feedback.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      feedback.textContent = 'Email selected. Copy manually.';
    }
    resetCopy = setTimeout(() => {
      feedback.textContent = '';
      copy.querySelector('use').setAttribute('href', '#copy');
    }, 2600);
  });
}
