const root = document.documentElement;
const storageKey = 'magia-palabras-lectura';
const preferences = { font: 'original', size: '100', spacing: 'normal', theme: 'claro', voice: '', rate: '1' };

try {
  Object.assign(preferences, JSON.parse(localStorage.getItem(storageKey) || '{}'));
} catch {
  // The controls also work when browser storage is unavailable.
}

const tools = document.querySelector('[data-reading-tools]');
tools.innerHTML = `
  <button type="button" class="theme-toggle">Modo oscuro</button>
  <details>
    <summary>Opciones DUA</summary>
    <div class="reading-panel">
      <label>Tipografía <select data-pref="font"><option value="original">Original</option><option value="sencilla">Sencilla</option></select></label>
      <label>Tamaño de letra <select data-pref="size"><option value="100">100 %</option><option value="115">115 %</option><option value="130">130 %</option><option value="150">150 %</option></select></label>
      <label>Interlineado <select data-pref="spacing"><option value="normal">Normal</option><option value="amplio">Amplio</option><option value="extra">Extra amplio</option></select></label>
      <fieldset>
        <legend>Lectura en voz alta</legend>
        <label>Voz <select data-pref="voice"><option value="">Automática en español</option></select></label>
        <label>Velocidad <select data-pref="rate"><option value="0.85">Pausada</option><option value="1">Normal</option><option value="1.15">Rápida</option></select></label>
        <div class="audio-controls">
          <button type="button" data-read>Leer página</button>
          <button type="button" data-pause disabled>Pausar</button>
          <button type="button" data-stop disabled>Detener</button>
        </div>
      </fieldset>
      <p class="audio-status" role="status"></p>
    </div>
  </details>`;
const themeButton = tools.querySelector('.theme-toggle');
const disclosure = tools.querySelector('details');
const options = tools.querySelectorAll('[data-pref]');

function applyPreferences() {
  root.dataset.font = preferences.font;
  root.dataset.textSize = preferences.size;
  root.dataset.spacing = preferences.spacing;
  root.dataset.theme = preferences.theme;
  themeButton.textContent = preferences.theme === 'oscuro' ? 'Modo claro' : 'Modo oscuro';
}

function savePreferences() {
  applyPreferences();
  try {
    localStorage.setItem(storageKey, JSON.stringify(preferences));
  } catch {
    // The current page still reflects the selected options.
  }
}

for (const option of options) {
  const key = option.dataset.pref;
  if (Array.from(option.options).some(item => item.value === preferences[key])) {
    option.value = preferences[key];
  }
  option.addEventListener('change', () => {
    preferences[key] = option.value;
    savePreferences();
  });
}

themeButton.addEventListener('click', () => {
  preferences.theme = preferences.theme === 'oscuro' ? 'claro' : 'oscuro';
  savePreferences();
});

tools.addEventListener('keydown', event => {
  if (event.key === 'Escape' && disclosure.open) {
    disclosure.open = false;
    disclosure.querySelector('summary').focus();
  }
});

applyPreferences();
tools.hidden = false;

const synth = window.speechSynthesis;
const read = tools.querySelector('[data-read]');
const pause = tools.querySelector('[data-pause]');
const stop = tools.querySelector('[data-stop]');
const status = tools.querySelector('.audio-status');
const voicePicker = tools.querySelector('[data-pref="voice"]');

if (synth && typeof SpeechSynthesisUtterance === 'function') {
  let voices = [];
  let active;
  let queue = [];

  function updateVoices() {
    voices = synth.getVoices().filter(voice => /^es(?:[-_]|$)/i.test(voice.lang));
    voicePicker.replaceChildren(new Option('Automática en español', ''));
    for (const voice of voices) {
      voicePicker.add(new Option(`${voice.name} (${voice.lang})`, voice.voiceURI));
    }
    voicePicker.value = voices.some(voice => voice.voiceURI === preferences.voice) ? preferences.voice : '';
  }

  function resetPlayback() {
    active = undefined;
    queue = [];
    read.disabled = false;
    pause.disabled = true;
    pause.textContent = 'Pausar';
    stop.disabled = true;
  }

  function speakNext() {
    const text = queue.shift();
    if (!text) {
      resetPlayback();
      status.textContent = 'Lectura finalizada.';
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find(item => item.voiceURI === voicePicker.value)
      || voices.find(item => /natural|premium|enhanced|neural/i.test(item.name))
      || voices.find(item => /^es[-_]ES$/i.test(item.lang))
      || voices[0];
    utterance.lang = voice?.lang || 'es-ES';
    if (voice) utterance.voice = voice;
    utterance.rate = Number(preferences.rate);
    utterance.onend = () => {
      if (active === utterance) speakNext();
    };
    utterance.onerror = () => {
      if (active !== utterance) return;
      resetPlayback();
      status.textContent = 'No se pudo reproducir el audio. Prueba otra voz si está disponible.';
    };
    active = utterance;
    synth.speak(utterance);
  }

  updateVoices();
  synth.addEventListener('voiceschanged', updateVoices);

  read.addEventListener('click', () => {
    queue = [...document.querySelectorAll('main h1, main h2, main h3, main p, main li, main .course-card a')]
      .filter(node => !node.closest('#buscar') && node.getClientRects().length)
      .map(node => node.innerText.trim())
      .filter(Boolean);
    pause.disabled = false;
    stop.disabled = false;
    read.disabled = true;
    status.textContent = 'Leyendo la página.';
    speakNext();
  });

  pause.addEventListener('click', () => {
    if (synth.paused) {
      synth.resume();
      pause.textContent = 'Pausar';
      status.textContent = 'Lectura reanudada.';
    } else {
      synth.pause();
      pause.textContent = 'Reanudar';
      status.textContent = 'Lectura en pausa.';
    }
  });

  stop.addEventListener('click', () => {
    resetPlayback();
    synth.cancel();
    status.textContent = 'Lectura detenida.';
  });

  window.addEventListener('pagehide', () => {
    if (!active) return;
    resetPlayback();
    synth.cancel();
  });
} else {
  read.disabled = true;
  status.textContent = 'Este navegador no ofrece lectura en voz alta.';
}
