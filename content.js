(() => {
  const DEFAULTS = {
    enabled: true,
    preset: 'slate',
    lightEditor: false,
    brightness: 94
  };

  let current = { ...DEFAULTS };

  function applySettings(s) {
    current = { ...DEFAULTS, ...s };
    const root = document.documentElement;
    root.setAttribute('data-bdm-active', current.enabled ? 'true' : 'false');
    root.setAttribute('data-bdm-preset', current.preset || 'slate');
    root.setAttribute('data-bdm-light-editor', current.lightEditor ? 'true' : 'false');
    root.style.setProperty('--bdm-brightness', String((Number(current.brightness) || 94) / 100));
    syncEditorIframes();
  }

  // Keep images inside same-origin Compose editor iframes from appearing inverted
  function syncEditorIframes() {
    const frames = document.querySelectorAll('iframe.editable, iframe[title*="Compose"], iframe[aria-label*="Compose"]');
    frames.forEach((frame) => {
      try {
        const doc = frame.contentDocument;
        if (!doc || !doc.head) return;
        let styleEl = doc.getElementById('bdm-iframe-fix');
        if (!styleEl) {
          styleEl = doc.createElement('style');
          styleEl.id = 'bdm-iframe-fix';
          doc.head.appendChild(styleEl);
        }
        if (current.enabled && !current.lightEditor) {
          styleEl.textContent = `
            img, video, picture, canvas, [style*="background-image"] {
              filter: invert(1) hue-rotate(180deg) !important;
            }
          `;
        } else {
          styleEl.textContent = '';
        }
      } catch (e) {
        // Cross-origin iframe; safely ignored
      }
    });
  }

  function showToast(text) {
    const host = document.body || document.documentElement;
    if (!host) return;
    let toast = document.getElementById('bdm-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'bdm-toast';
      host.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add('bdm-show');
    clearTimeout(toast._bdmTimer);
    toast._bdmTimer = setTimeout(() => toast.classList.remove('bdm-show'), 1500);
  }

  // Apply defaults immediately at document_start to prevent white flash
  applySettings(DEFAULTS);

  // Load saved settings from chrome.storage.sync
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULTS, (items) => {
      applySettings(items);
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'sync') return;
      const next = { ...current };
      for (const [k, v] of Object.entries(changes)) {
        next[k] = v.newValue;
      }
      applySettings(next);
    });
  }

  // Watch for newly loaded Blogger composer iframes (SPA navigation)
  const observer = new MutationObserver(() => {
    syncEditorIframes();
  });
  document.addEventListener('DOMContentLoaded', () => {
    syncEditorIframes();
    observer.observe(document.body, { childList: true, subtree: true });
  });

  // Keyboard shortcut: Alt + Shift + D to toggle dark mode instantly
  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
      e.preventDefault();
      const nextEnabled = !current.enabled;
      applySettings({ ...current, enabled: nextEnabled });
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
        chrome.storage.sync.set({ enabled: nextEnabled });
      }
      showToast(nextEnabled ? 'Blogger Dark Mode: On' : 'Blogger Dark Mode: Off');
    }
  });
})();
