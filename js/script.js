// script.js - hamburger menu for mobile navigation

// Grab the nav and the button that opens it
const siteNav = document.querySelector('.site-nav');
const navToggle = document.querySelector('.nav-toggle');

// Open or close the menu and keep the icon and labels in sync
function setMenu(isOpen) {
  // The .nav-open class tells the CSS to slide the menu open
  siteNav.classList.toggle('nav-open', isOpen);

  // Swap the icon: X when open, three lines when closed
  navToggle.textContent = isOpen ? '\u2715' : '\u2630';

  // Let screen readers know what the button does and if the menu is open
  navToggle.setAttribute('aria-expanded', isOpen);
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

// Toggle the menu when the button is clicked
navToggle.addEventListener('click', function () {
  setMenu(!siteNav.classList.contains('nav-open'));
});

// Close the menu with the Escape key
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && siteNav.classList.contains('nav-open')) {
    setMenu(false);
    navToggle.focus();
  }
});

// Reset the menu if the window grows to tablet or desktop size
window.addEventListener('resize', function () {
  if (window.innerWidth >= 768) {
    setMenu(false);
  }
});
