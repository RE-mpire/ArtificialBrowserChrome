// fakeWindow.js - A module to create a fake browser window component

import { loadComponent, createComponent } from './lib/components.js';


let windowType;

export function initfakeWindow() {
  console.log("Initializing fake window...");

  // Get Browser and OS information
  const ua = navigator.userAgent;
  let browser = "chrome"; // Default to Chrome

  if (/Chrome\/([\d.]+)/.test(ua)) {
    browser = "chrome";
  } else if (/Safari\/([\d.]+)/.test(ua)) {
    browser = "safari";
  } else if (/Firefox\/([\d.]+)/.test(ua)) {
    browser = "firefox";
  }

  let os = "mac"; // Default to Mac
  if (/Windows/i.test(ua)) os = "win";
  else if (/Mac/i.test(ua)) os = "mac";

  if (browser == "safari" && os == "win") {
    console.log("WHAT!?!")
  }

  windowType = `${os}-${browser}`;
}

loadComponent('fake-window', function () {
  setTimeout(() => {
    const wrapper = document.getElementById('window-container');
    createComponent(
      'fake-window',
      {
        platformBrowser: windowType,
        title: 'My Custom Window',
        domainName: 'example.com',
        domainPath: '',
        iframeSrc: 'https://example.com',
      },
      function (el) {
        el.style.width = '35%';
        el.style.height = '600px';
        el.style.minWidth = '300px';
        el.style.left = '20px';
        el.style.top = '20px';
        wrapper.appendChild(el);
      }
    );
  }, 100);
});


// Function to change the window type dynamically
export function changeWindowType(newType) {
  const wrapper = document.getElementById('window-container');
  wrapper.querySelectorAll(`.${windowType}`).forEach(el => {
    el.classList.remove(windowType);
    el.classList.add(newType);
  });
  windowType = newType;
}

window.changeWindowType = changeWindowType;
window.windowType = windowType;

function updateDarkMode(isDark) {
  document.body.classList.toggle('is-dark', isDark);
}

// Get initial dark mode preference and set up listener
const darkQuery = window?.matchMedia('(prefers-color-scheme: dark)') ?? false;
updateDarkMode(darkQuery.matches);

darkQuery.addEventListener('change', e => updateDarkMode(e.matches));

// Toggle dark mode on button click (if button exists)v
document.querySelector('.dark-mode-toggle')?.addEventListener('click', e => {
  e.preventDefault();
  console.log('Toggling dark mode');
  document.body.classList.toggle('is-dark');
});