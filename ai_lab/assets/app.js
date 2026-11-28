/* Local navigation, search and mathematics. No account or analytics required. */
(() => {
  const root = document.body.dataset.root;
  const language = document.getElementById('course-language');
  if (language) {
    const setLanguage = (value) => {
      language.value = value === 'en' ? 'en' : 'it';
      document.querySelectorAll('[data-course-language]').forEach((section) => {
        section.hidden = section.dataset.courseLanguage !== language.value;
      });
    };
    const saved = document.cookie.split('; ').find((item) => item.startsWith('googtrans='));
    setLanguage(saved && decodeURIComponent(saved.split('=').slice(1).join('=')) === '/it/en' ? 'en' : 'it');
    language.addEventListener('change', () => {
      const path = new URL(root, location.href).pathname;
      document.cookie = 'googtrans=; Max-Age=0; path=/; SameSite=Lax';
      document.cookie = `googtrans=; Max-Age=0; path=${path}; SameSite=Lax`;
      if (language.value === 'en') document.cookie = `googtrans=/it/en; path=${path}; SameSite=Lax`;
      location.reload();
    });
    if (language.value === 'en') {
      window.aiLabTranslateInit = () => {
        new window.google.translate.TranslateElement({pageLanguage: 'it', includedLanguages: 'en', autoDisplay: false}, 'google-translate');
      };
      const script = document.createElement('script');
      script.src = 'https://translate.google.com/translate_a/element.js?cb=aiLabTranslateInit';
      script.onerror = () => {
        const status = document.getElementById('translation-status');
        status.hidden = false;
        status.textContent = 'Automatic translation is unavailable. The original English Kaggle lessons are still available.';
      };
      document.head.append(script);
    }
  }
  const themeButton = document.getElementById('theme');
  const setTheme = (dark) => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.textContent = dark ? 'Tema chiaro' : 'Tema scuro';
  };
  let preference;
  try { preference = localStorage.getItem('ai-lab-theme'); } catch (_) { /* Storage may be disabled. */ }
  setTheme(preference ? preference === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  themeButton.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    setTheme(dark);
    try { localStorage.setItem('ai-lab-theme', dark ? 'dark' : 'light'); } catch (_) { /* Use session theme. */ }
  });
  const menu = document.getElementById('menu');
  const sidebar = document.getElementById('sidebar');
  menu.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      sidebar.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      if (matchMedia('(max-width: 720px)').matches) menu.focus();
    }
  });
  let indexPromise;
  let searchVersion = 0;
  const search = document.getElementById('search');
  const results = document.getElementById('results');
  const status = document.getElementById('search-status');
  search.addEventListener('input', async () => {
    const version = ++searchVersion;
    const query = search.value.trim().toLocaleLowerCase('it');
    results.replaceChildren();
    status.textContent = '';
    if (query.length < 2) return;
    try {
      indexPromise ??= fetch(root + 'search.json').then((response) => {
        if (!response.ok) throw new Error('Search unavailable');
        return response.json();
      }).catch((error) => { indexPromise = undefined; throw error; });
      const index = await indexPromise;
      if (version !== searchVersion) return;
      const terms = query.split(/\s+/);
      const hits = index.filter((entry) => terms.every((term) => (entry.title + ' ' + entry.text).toLocaleLowerCase('it').includes(term)));
      status.textContent = `${hits.length} risultati; mostrati i primi 12.`;
      for (const hit of hits.slice(0, 12)) {
        const link = document.createElement('a');
        link.href = root + hit.url;
        link.textContent = hit.title;
        results.append(link);
      }
    } catch (_) { status.textContent = 'Ricerca non disponibile. Usa l’indice del corso.'; }
  });
  if (typeof renderMathInElement === 'function') {
    renderMathInElement(document.querySelector('article'), {
      delimiters: [{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},
                   {left:'\\(',right:'\\)',display:false},{left:'$',right:'$',display:false}],
      throwOnError: false,
      trust: false,
    });
  }
  document.querySelectorAll('article img').forEach((element) => {
    element.loading = 'lazy';
    element.addEventListener('error', () => {
      const caption = document.createElement('p');
      caption.className = 'notice';
      caption.textContent = `Immagine non disponibile: ${element.alt || 'figura del corso'}.`;
      element.replaceWith(caption);
    }, {once: true});
  });
  document.querySelectorAll('.dataset-browser').forEach((browser) => {
    const open = browser.querySelector('.dataset-open');
    const view = browser.querySelector('.dataset-view');
    const loadDataset = async () => {
      open.disabled = true;
      view.textContent = 'Caricamento del CSV…';
      try {
        const response = await fetch(browser.dataset.csv);
        if (!response.ok) throw new Error('CSV unavailable');
        const csv = (await response.text()).replace(/^\uFEFF/, '');
        const readRow = (start) => {
          let i = start, value = '', quoted = false;
          const row = [];
          while (i < csv.length) {
            const char = csv[i++];
            if (quoted) {
              if (char === '"' && csv[i] === '"') { value += '"'; i++; }
              else if (char === '"') quoted = false;
              else value += char;
            } else if (char === '"' && value === '') quoted = true;
            else if (char === ',') { row.push(value); value = ''; }
            else if (char === '\n' || char === '\r') {
              if (char === '\r' && csv[i] === '\n') i++;
              row.push(value);
              return {row, next: i};
            } else value += char;
          }
          row.push(value);
          return {row, next: i};
        };
        const header = readRow(0), rows = [];
        let offset = header.next;
        while (offset < csv.length) {
          const result = readRow(offset);
          rows.push(result.row);
          offset = result.next;
        }
        let filtered = rows.map((_, i) => i), page = 0, sortColumn = -1, ascending = true;
        view.replaceChildren();
        const controls = document.createElement('div');
        controls.className = 'dataset-controls';
        const searchLabel = document.createElement('label');
        searchLabel.textContent = 'Cerca nei dati';
        const search = document.createElement('input');
        search.type = 'search'; search.placeholder = 'Cerca in tutte le colonne…';
        searchLabel.append(search);
        const columnLabel = document.createElement('label');
        columnLabel.textContent = 'Esamina una colonna';
        const column = document.createElement('select');
        const blank = document.createElement('option'); blank.value = ''; blank.textContent = 'Scegli una colonna'; column.append(blank);
        header.row.forEach((name, i) => { const option = document.createElement('option'); option.value = i; option.textContent = name; column.append(option); });
        columnLabel.append(column);
        controls.append(searchLabel, columnLabel);
        const summary = document.createElement('div');
        summary.className = 'dataset-summary';
        const caption = document.createElement('p');
        caption.setAttribute('role', 'status');
        const table = document.createElement('table');
        const pager = document.createElement('div');
        const previous = document.createElement('button'); previous.type = 'button'; previous.textContent = '← Precedenti';
        const next = document.createElement('button'); next.type = 'button'; next.textContent = 'Successive →';
        pager.append(previous, document.createTextNode(' '), next);
        view.append(controls, summary, caption, table, pager);
        const sortRows = () => {
          if (sortColumn < 0) return;
          const direction = ascending ? 1 : -1;
          filtered.sort((a, b) => {
            const x = rows[a][sortColumn] ?? '', y = rows[b][sortColumn] ?? '';
            if (!x || !y) return !x && !y ? a - b : !x ? 1 : -1;
            const nx = Number(x), ny = Number(y);
            const result = Number.isFinite(nx) && Number.isFinite(ny) ? nx - ny : x.localeCompare(y, undefined, {numeric: true, sensitivity: 'base'});
            return result ? direction * result : a - b;
          });
        };
        const show = () => {
          table.replaceChildren();
          const head = table.createTHead().insertRow();
          header.row.forEach((name, i) => {
            const th = document.createElement('th'); th.scope = 'col';
            if (i === sortColumn) th.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
            const button = document.createElement('button'); button.type = 'button'; button.className = 'dataset-sort';
            button.textContent = name + (i === sortColumn ? (ascending ? ' ▲' : ' ▼') : ' ↕');
            button.setAttribute('aria-label', `Ordina per ${name}`);
            button.addEventListener('click', () => { ascending = i === sortColumn ? !ascending : true; sortColumn = i; sortRows(); page = 0; show(); });
            th.append(button); head.append(th);
          });
          const body = table.createTBody(), start = page * 25;
          filtered.slice(start, start + 25).forEach((i) => {
            const tr = body.insertRow(); rows[i].forEach((value) => { tr.insertCell().textContent = value; });
          });
          caption.textContent = filtered.length ? `Righe ${start + 1}–${Math.min(start + 25, filtered.length)} di ${filtered.length} (${rows.length} totali)` : 'Nessun risultato.';
          previous.disabled = page === 0; next.disabled = start + 25 >= filtered.length;
        };
        previous.addEventListener('click', () => { page--; show(); });
        next.addEventListener('click', () => { page++; show(); });
        let timer;
        search.addEventListener('input', () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            const query = search.value.trim().toLocaleLowerCase();
            filtered = [];
            rows.forEach((row, i) => { if (!query || row.some((value) => value.toLocaleLowerCase().includes(query))) filtered.push(i); });
            sortRows(); page = 0; show();
          }, 200);
        });
        column.addEventListener('change', () => {
          if (column.value === '') { summary.textContent = ''; return; }
          const index = Number(column.value), values = rows.map((row) => row[index] ?? '').filter((value) => value.trim() !== '');
          const numbers = values.map(Number), numeric = values.length > 0 && numbers.every(Number.isFinite);
          const frequencies = new Map();
          values.forEach((value) => frequencies.set(value, (frequencies.get(value) || 0) + 1));
          const details = document.createElement('p');
          details.textContent = `${header.row[index]}: ${values.length} valori presenti, ${rows.length - values.length} celle vuote, ${frequencies.size} valori distinti.`;
          summary.replaceChildren(details);
          if (numeric) {
            let min = Infinity, max = -Infinity, sum = 0;
            numbers.forEach((n) => { min = Math.min(min, n); max = Math.max(max, n); sum += n; });
            details.textContent += ` Minimo: ${min}; massimo: ${max}; media: ${Number((sum / numbers.length).toFixed(2))}.`;
          }
          const frequent = [...frequencies.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
          if (frequent.length) {
            const title = document.createElement('strong'); title.textContent = 'Valori più frequenti';
            const list = document.createElement('ul'); list.className = 'dataset-frequencies';
            frequent.forEach(([value, count]) => {
              const item = document.createElement('li');
              const label = document.createElement('span'); label.textContent = `${value}: ${count}`;
              const bar = document.createElement('span'); bar.className = 'dataset-bar'; bar.style.width = `${100 * count / frequent[0][1]}%`; bar.setAttribute('aria-hidden', 'true');
              item.append(label, bar); list.append(item);
            });
            summary.append(title, list);
          }
        });
        open.hidden = true;
        const preview = browser.parentElement.querySelector('.dataset-preview');
        if (preview) preview.hidden = true;
        show();
      } catch (_) {
        view.textContent = 'Impossibile caricare il CSV. Riprova oppure usa il pulsante di download.';
        open.disabled = false;
      }
    };
    open.addEventListener('click', loadDataset);
    loadDataset();
  });
  const demo = document.getElementById('model-demo');
  if (demo) {
    fetch(root + 'assets/reference-model.json').then((response) => {
      if (!response.ok) throw new Error('Model unavailable');
      return response.json();
    }).then((model) => {
      const update = () => {
        const values = [...demo.querySelectorAll('input')].map((input) => Number(input.value));
        let score = model.bias;
        values.forEach((value, index) => { score += ((value - model.mean[index]) / model.scale[index]) * model.weights[index]; });
        const probability = 1 / (1 + Math.exp(-score));
        const label = probability >= 0.5 ? 'beta' : 'alfa';
        demo.querySelector('output').textContent = `Classe prevista: ${label}. Probabilità stimata di beta: ${(100 * probability).toFixed(1)}%.`;
        demo.querySelectorAll('[data-value]').forEach((label, index) => { label.textContent = values[index].toFixed(1); });
      };
      demo.addEventListener('input', update);
      update();
    }).catch(() => { demo.querySelector('output').textContent = 'Modello non disponibile. Esegui il notebook di riferimento per rigenerarlo.'; });
  }
})();
