const DEFAULTS = {
  enabled: true,
  preset: 'slate',
  lightEditor: false,
  brightness: 94
};

const enabledEl = document.getElementById('toggle-enabled');
const lightEditorEl = document.getElementById('toggle-light-editor');
const brightnessEl = document.getElementById('brightness');
const brightnessValEl = document.getElementById('brightness-val');
const presetBtns = Array.from(document.querySelectorAll('.preset'));

function render(s) {
  enabledEl.checked = !!s.enabled;
  lightEditorEl.checked = !!s.lightEditor;
  brightnessEl.value = String(s.brightness);
  brightnessValEl.textContent = `${s.brightness}%`;
  presetBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.preset === s.preset);
  });
}

chrome.storage.sync.get(DEFAULTS, (items) => {
  render({ ...DEFAULTS, ...items });
});

enabledEl.addEventListener('change', () => {
  chrome.storage.sync.set({ enabled: enabledEl.checked });
});

lightEditorEl.addEventListener('change', () => {
  chrome.storage.sync.set({ lightEditor: lightEditorEl.checked });
});

brightnessEl.addEventListener('input', () => {
  const val = Number(brightnessEl.value);
  brightnessValEl.textContent = `${val}%`;
  chrome.storage.sync.set({ brightness: val });
});

presetBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = btn.dataset.preset;
    presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
    chrome.storage.sync.set({ preset });
  });
});
