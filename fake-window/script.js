// components fake-window.js

import { windowManager, makeDraggable, maximizeWindow, hideWindow } from '/lib/windowManager.js';

// Initialization
{
  const componentName = 'fake-window';

  // Ensure the component's CSS is loaded once
  if (!document.getElementById(componentName + '-css')) {
    const link = document.createElement('link');
    link.id = componentName + '-css';
    link.rel = 'stylesheet';
    link.href = '/components/' + componentName + '/style.css';
    document.head.appendChild(link);
  }


  // Component definition
  window[componentName] = {
    template: function ({ platformBrowser, title, domainName, domainPath, iframeSrc }) {
      return `
      <div class="window ${platformBrowser}">
        <div class="titlebar-width">
          <div class="titlebar">
            <div class="logo-wrap">
              <img src="/assets/browser/logo.svg" width="20px" class="site-favicon">
              <span class="titlebar-text">${title}</span>
            </div>
            <div class="controls">
              <button class="control-btn exit"></button>
              <button class="control-btn minimize"></button>
              <button class="control-btn maximize"></button>
            </div>
          </div>
          <div class="url-bar">
            <img src="/assets/browser/ssl.svg" width="20px" class="ssl-padlock">
            <span class="domain-name">${domainName}</span>
            <span class="domain-path">${domainPath}</span>
          </div>
        </div>
        <iframe class="content" src="${iframeSrc}" frameBorder="0"></iframe>
      </div>
    `;
    },
    makeComponent: function ({ platformBrowser, title, domainName, domainPath, iframeSrc }) {
      const wrapper = document.createElement(componentName.toLowerCase());
      wrapper.innerHTML = this.template({ platformBrowser, title, domainName, domainPath, iframeSrc }).trim();
      const windowElem = wrapper.firstChild;
      windowManager.windows.push(windowElem);

      // Add drag functionality
      const titleElem = windowElem.querySelector('.titlebar');
      makeDraggable(windowElem, titleElem);

      // Add exit functionality
      const exitBtn = windowElem.querySelector('.exit');
      exitBtn.addEventListener('click', function () {
        hideWindow(windowElem);
      });

      // Add maximize functionality
      const maximizeBtn = windowElem.querySelector('.maximize');
      maximizeBtn.addEventListener('click', function () {
        maximizeWindow(windowElem);
      });

      // Bring window to front on click
      windowElem.addEventListener('mousedown', function () {
        windowManager.bringToFront(windowElem);
      });

      // Set initial z-index
      windowManager.bringToFront(windowElem);
      return wrapper.firstChild;
    }
  };

} // end scope