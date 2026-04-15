/**
 * Simple hash-based SPA router.
 * Maps hash fragments to view render functions.
 */

const routes = {};
let currentView = null;
let appContainer = null;

export function registerRoute(hash, renderFn) {
  routes[hash] = renderFn;
}

export function navigate(hash, state = {}) {
  window._routeState = state;
  window.location.hash = hash;
}

export function getRouteState() {
  return window._routeState || {};
}

export function initRouter(containerId) {
  appContainer = document.getElementById(containerId);
  
  window.addEventListener('hashchange', handleRoute);
  handleRoute(); // Handle initial route
}

function handleRoute() {
  const hash = window.location.hash || '#landing';
  const renderFn = routes[hash];
  
  if (renderFn && appContainer) {
    // Fade out
    appContainer.style.opacity = '0';
    appContainer.style.transform = 'translateY(8px)';
    
    setTimeout(() => {
      appContainer.innerHTML = '';
      renderFn(appContainer);
      currentView = hash;
      
      // Fade in
      requestAnimationFrame(() => {
        appContainer.style.opacity = '1';
        appContainer.style.transform = 'translateY(0)';
      });
    }, 200);
  }
}

export function getCurrentRoute() {
  return window.location.hash || '#landing';
}
