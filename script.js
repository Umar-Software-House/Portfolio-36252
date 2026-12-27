// Leave every project and quote readable when JavaScript is unavailable.
const projects = document.querySelectorAll('#project-list article');
const projectToggle = document.querySelector('#toggle-projects');
const filters = document.querySelector('#filters');
const projectHeading = document.querySelector('#projects-heading');

function showProjects(category) {
    const selectedOnly = category === 'selected';
    for (const card of projects) {
        card.hidden = selectedOnly
            ? !card.hasAttribute('data-selected')
            : category !== 'all' && card.dataset.category !== category;
    }
    for (const button of filters.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', button.dataset.filter === category);
    }
    filters.hidden = selectedOnly;
    projectHeading.textContent = selectedOnly ? 'Selected Projects' : 'All Projects';
    projectToggle.setAttribute('aria-expanded', !selectedOnly);
    projectToggle.querySelector('span').textContent = selectedOnly
        ? 'View all ' + projects.length
        : 'Show selected';
}

projectToggle.addEventListener('click', () => showProjects(filters.hidden ? 'all' : 'selected'));
for (const button of filters.querySelectorAll('button')) {
    button.addEventListener('click', () => showProjects(button.dataset.filter));
}
showProjects('selected');
projectToggle.hidden = false;

// Feedback changes only when requested. Preserve the old testimonial link.
const feedback = document.querySelector('#testimonials');
const quotes = feedback.querySelectorAll('figure');
const controls = feedback.querySelector('.quote-controls');
let currentQuote = 0;

function changeQuote(step) {
    currentQuote = (currentQuote + step + quotes.length) % quotes.length;
    quotes.forEach((quote, index) => { quote.hidden = index !== currentQuote; });
    controls.querySelector('span').textContent = (currentQuote + 1) + ' / ' + quotes.length;
}
controls.querySelector('button:first-child').addEventListener('click', () => changeQuote(-1));
controls.querySelector('button:last-child').addEventListener('click', () => changeQuote(1));
changeQuote(0);
controls.hidden = false;

function followSectionLink() {
    // Old bookmarks point to sections that now live on the skills page.
    if (location.hash === '#skills' || location.hash === '#experience') {
        location.replace('/skills/' + location.hash);
        return;
    }
    if (location.hash === '#testimonials') feedback.open = true;
    const target = document.getElementById(location.hash.slice(1));
    for (const link of document.querySelectorAll('nav a')) {
        if (target?.closest('section')?.id === link.hash.slice(1)) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    }
}
window.addEventListener('hashchange', followSectionLink);
followSectionLink();
