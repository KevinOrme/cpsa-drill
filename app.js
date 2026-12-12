'use strict';

// ---------- storage ----------
const STORE_KEY = 'cpsa-drill-v1';
const DEFAULT_STATE = { cards: {}, read: {}, settings: { typing: true, length: 20, topics: [], modes: [] } };

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (s && s.cards) return { ...DEFAULT_STATE, ...s, settings: { ...DEFAULT_STATE.settings, ...s.settings } };
  } catch (e) { /* fall through */ }
  return structuredClone(DEFAULT_STATE);
}
let state = loadState();
const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(state));

// ---------- spaced repetition (Leitner boxes) ----------
// Box 0 = new. A right answer moves a card up one box; a wrong one drops it to box 1.
const MIN = 60 * 1000, DAY = 24 * 60 * MIN;
const INTERVALS = [0, 2 * MIN, 1 * DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY, 90 * DAY];
const MASTERED_BOX = 4;

function cardState(id) { return state.cards[id] || { box: 0, due: 0, seen: 0, right: 0 }; }
function review(id, correct) {
  const c = cardState(id);
  c.seen++;
  if (correct) { c.right++; c.box = Math.min(c.box + 1, INTERVALS.length - 1); }
  else c.box = 1;
  c.due = Date.now() + INTERVALS[c.box];
  c.last = Date.now();
  state.cards[id] = c;
  save();
}

// ---------- CSV ----------
function parseCSV(text) {
  const rows = []; let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some(f => f.trim() !== '')) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some(f => f.trim() !== '')) rows.push(row);
  const head = rows.shift().map(h => h.trim());
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || '').trim()])));
}

// ---------- question bank ----------
const MODES = {
  port2svc: 'What runs on this port?',
  svc2port: 'Which port?',
  proto: 'TCP, UDP or both?',
  attacker: 'What does this give an attacker?',
  scenario: 'Scenarios',
  concept: 'Key facts',
  command: 'Command builder',
  flag: 'Flag spotting',
};
let services = [], bank = [];

const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (arr, n) => shuffle(arr).slice(0, n);
const portLabel = s => (s.proto === 'TCP/UDP' ? `port ${s.port}` : `${s.proto} ${s.port}`);
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);

function buildBank(svcRows, qRows) {
  const out = [];
  svcRows.forEach(s => {
    const key = `${s.port}-${s.proto}`;
    const others = svcRows.filter(o => o !== s);
    out.push({
      id: `p2s-${key}`, mode: 'port2svc', topic: s.area, syllabus: s.syllabus,
      question: `What normally runs on ${portLabel(s)}?`,
      answer: s.service,
      wrong: () => sample(others.filter(o => o.service !== s.service).map(o => o.service), 3),
      explain: `${cap(portLabel(s))} is ${s.service} (${s.proto}). ${s.attacker}.`,
    });
    // service -> port: skip when several rows share a name
    if (svcRows.filter(o => o.service === s.service).length === 1) {
      out.push({
        id: `s2p-${key}`, mode: 'svc2port', topic: s.area, syllabus: s.syllabus, typed: true,
        question: `Which port does ${s.service} use by default?`,
        answer: s.port,
        wrong: () => sample([...new Set(others.map(o => o.port).filter(p => p !== s.port))], 3),
        explain: `${s.service} uses ${s.proto} ${s.port}.`,
      });
    }
    out.push({
      id: `pro-${key}`, mode: 'proto', topic: s.area, syllabus: s.syllabus, fixed: ['TCP', 'UDP', 'TCP/UDP'],
      question: `Is ${s.service} (port ${s.port}) TCP, UDP or both?`,
      answer: s.proto,
      explain: `${s.service} on ${s.port} uses ${s.proto === 'TCP/UDP' ? 'both TCP and UDP' : s.proto}.` +
        (s.service === 'DNS' ? ' Queries use UDP; zone transfers and large replies use TCP.' : ''),
    });
    out.push({
      id: `att-${key}`, mode: 'attacker', topic: s.area, syllabus: s.syllabus,
      question: `${cap(portLabel(s))} (${s.service}) is open. What does it most likely give you?`,
      answer: s.attacker,
      wrong: () => sample(others.filter(o => o.attacker !== s.attacker).map(o => o.attacker), 3),
      explain: `How to enumerate it: ${s.enum}`,
    });
  });
  qRows.forEach(q => {
    if (!q.id || !q.question) return;
    const wrong = [q.wrong1, q.wrong2, q.wrong3].filter(Boolean);
    out.push({
      id: `q-${q.id}`, mode: q.mode || 'scenario', topic: q.topic || 'General', syllabus: q.syllabus,
      question: q.question, answer: q.answer, wrong: () => wrong, explain: q.explanation,
    });
  });
  return out;
}

// ---------- UI helpers ----------
const $ = id => document.getElementById(id);
const el = (tag, attrs = {}, text) => { const e = document.createElement(tag); Object.assign(e, attrs); if (text != null) e.textContent = text; return e; };

function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  $(`view-${name}`).classList.remove('hidden');
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.view === name || (name === 'drill' || name === 'done') && b.dataset.view === 'home' || (name === 'topic' || name === 'lesson') && b.dataset.view === 'learn'));
  if (name === 'home') renderHome();
  if (name === 'learn') renderLearn();
  if (name === 'progress') renderProgress();
  if (name === 'settings') renderSettings();
  window.scrollTo(0, 0);
}

const allTopics = () => [...new Set(bank.map(q => q.topic))].sort();
const activeTopics = () => (state.settings.topics.length ? state.settings.topics : allTopics());
const activeModes = () => (state.settings.modes.length ? state.settings.modes : Object.keys(MODES));
const inFilter = q => activeTopics().includes(q.topic) && activeModes().includes(q.mode);

function chipGroup(container, values, labels, selected, onToggle) {
  container.innerHTML = '';
  const all = el('button', { className: 'chip' + (selected.length === 0 ? ' on' : '') }, 'All');
  all.onclick = () => onToggle(null);
  container.append(all);
  values.forEach(v => {
    const b = el('button', { className: 'chip' + (selected.includes(v) ? ' on' : '') }, labels ? labels[v] : v);
    b.onclick = () => onToggle(v);
    container.append(b);
  });
}
function toggleIn(list, v) { if (v === null) return []; return list.includes(v) ? list.filter(x => x !== v) : [...list, v]; }

function renderHome() {
  const now = Date.now();
  const pool = bank.filter(inFilter);
  $('stat-due').textContent = pool.filter(q => { const c = state.cards[q.id]; return c && c.due <= now; }).length;
  $('stat-new').textContent = pool.filter(q => !state.cards[q.id]).length;
  $('stat-mastered').textContent = pool.filter(q => cardState(q.id).box >= MASTERED_BOX).length;
  chipGroup($('topic-chips'), allTopics(), null, state.settings.topics, v => { state.settings.topics = toggleIn(state.settings.topics, v); save(); renderHome(); });
  chipGroup($('mode-chips'), Object.keys(MODES), MODES, state.settings.modes, v => { state.settings.modes = toggleIn(state.settings.modes, v); save(); renderHome(); });
}

// ---------- session ----------
let session = null;

function pickSession() {
  const now = Date.now(), n = state.settings.length;
  const pool = bank.filter(inFilter);
  const due = shuffle(pool.filter(q => state.cards[q.id] && state.cards[q.id].due <= now))
    .sort((a, b) => cardState(a.id).box - cardState(b.id).box);
  const fresh = shuffle(pool.filter(q => !state.cards[q.id]));
  const later = pool.filter(q => state.cards[q.id] && state.cards[q.id].due > now)
    .sort((a, b) => state.cards[a.id].due - state.cards[b.id].due);
  return [...due, ...fresh, ...later].slice(0, n);
}

function startSession() {
  const qs = pickSession();
  if (!qs.length) { alertMsg('No questions match those filters.'); return; }
  session = { qs, i: 0, right: 0, wrong: [], requeued: new Set() };
  showView('drill');
  showQuestion();
}
function alertMsg(m) { const p = el('p', { className: 'muted' }, m); $('view-home').prepend(p); setTimeout(() => p.remove(), 3000); }

function showQuestion() {
  const q = session.qs[session.i];
  session.answered = false;
  $('drill-count').textContent = `${session.i + 1} / ${session.qs.length}`;
  $('drill-tag').textContent = q.topic + (q.syllabus ? ` · ${q.syllabus}` : '');
  $('q-mode').textContent = MODES[q.mode] || q.mode;
  $('q-text').textContent = q.question;
  $('q-feedback').className = 'feedback hidden';
  $('q-next').classList.add('hidden');
  const opts = $('q-options'); opts.innerHTML = '';
  const typed = q.typed && state.settings.typing;
  $('q-typed').classList.toggle('hidden', !typed);
  if (typed) {
    $('q-input').value = ''; $('q-input').disabled = false;
    setTimeout(() => $('q-input').focus(), 50);
    return;
  }
  const choices = q.fixed ? q.fixed : shuffle([q.answer, ...q.wrong()]);
  choices.forEach(c => {
    const b = el('button', { className: 'option' }, c);
    b.onclick = () => answer(c, b);
    opts.append(b);
  });
}

function answer(given, btn) {
  if (session.answered) return;
  session.answered = true;
  const q = session.qs[session.i];
  const correct = String(given).trim().toLowerCase() === String(q.answer).trim().toLowerCase();
  review(q.id, correct);
  if (correct) session.right++;
  else {
    session.wrong.push(q);
    // ask a missed question once more at the end of this session
    if (!session.requeued.has(q.id)) { session.requeued.add(q.id); session.qs.push(q); }
  }
  document.querySelectorAll('#q-options .option').forEach(b => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add('right');
  });
  if (btn && !correct) btn.classList.add('wrong');
  $('q-input').disabled = true;
  const fb = $('q-feedback');
  fb.className = 'feedback ' + (correct ? 'ok' : 'bad');
  fb.innerHTML = '';
  fb.append(el('strong', {}, correct ? 'Correct.' : `Answer: ${q.answer}`));
  if (q.explain) fb.append(el('p', {}, q.explain));
  $('q-next').classList.remove('hidden');
}

function next() {
  session.i++;
  if (session.i >= session.qs.length) return finish();
  showQuestion();
}
function finish() {
  const { right, qs, wrong } = session;
  $('done-summary').textContent = `${right} of ${qs.length} answers right (missed questions were asked again).` +
    (wrong.length ? ` Weak spots this time: ${[...new Set(wrong.map(q => q.topic))].join(', ')}.` : ' Nothing missed.');
  session = null;
  showView('done');
}

// ---------- progress ----------
function renderProgress() {
  const list = $('progress-list'); list.innerHTML = '';
  allTopics().forEach(t => {
    const qs = bank.filter(q => q.topic === t);
    const seen = qs.filter(q => state.cards[q.id]);
    const mastered = qs.filter(q => cardState(q.id).box >= MASTERED_BOX).length;
    const tries = seen.reduce((a, q) => a + state.cards[q.id].seen, 0);
    const right = seen.reduce((a, q) => a + state.cards[q.id].right, 0);
    const pct = Math.round((mastered / qs.length) * 100);
    const row = el('div', { className: 'card progress' });
    row.append(el('div', { className: 'prow' }, ''));
    row.firstChild.append(el('strong', {}, t), el('span', {}, `${pct}% mastered`));
    const bar = el('div', { className: 'bar' }); const fill = el('div'); fill.style.width = pct + '%'; bar.append(fill);
    row.append(bar);
    row.append(el('small', { className: 'muted' },
      `${seen.length}/${qs.length} seen · accuracy ${tries ? Math.round((right / tries) * 100) + '%' : 'n/a'}`));
    list.append(row);
  });
}

// ---------- settings ----------
function renderSettings() {
  $('set-typing').checked = state.settings.typing;
  $('set-length').value = String(state.settings.length);
  $('bank-info').textContent = `Question bank: ${bank.length} questions from ${services.length} services plus hand-written questions.`;
}
$('set-typing').onchange = e => { state.settings.typing = e.target.checked; save(); };
$('set-length').onchange = e => { state.settings.length = Number(e.target.value); save(); };
$('export').onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: `cpsa-progress-${new Date().toISOString().slice(0, 10)}.json` });
  a.click();
};
$('import').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const s = JSON.parse(await f.text());
    if (!s.cards) throw new Error('not a progress file');
    state = { ...DEFAULT_STATE, ...s, settings: { ...DEFAULT_STATE.settings, ...s.settings } };
    save(); renderSettings(); $('bank-info').textContent = 'Progress imported.';
  } catch (err) { $('bank-info').textContent = 'That file is not a progress export.'; }
};
let resetArmed = false;
$('reset').onclick = () => {
  if (!resetArmed) { resetArmed = true; $('reset').textContent = 'Tap again to wipe everything'; setTimeout(() => { resetArmed = false; $('reset').textContent = 'Reset all progress'; }, 4000); return; }
  state = structuredClone(DEFAULT_STATE); save(); resetArmed = false; $('reset').textContent = 'Reset all progress'; renderSettings();
};


// ---------- learn mode ----------
let lessons = [];
let currentTopic = null;

// Small Markdown renderer: headings, lists, tables, code, bold, italics, inline code, links.
function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function inline(t) {
  return esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}
function markdown(md) {
  const lines = md.replace(/\r/g, '').split('\n'); let html = '', i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^```/.test(l)) { let code = ''; i++; while (i < lines.length && !/^```/.test(lines[i])) code += lines[i++] + '\n'; i++; html += `<pre><code>${esc(code)}</code></pre>`; continue; }
    const h = l.match(/^(#{1,4})\s+(.*)/); if (h) { const n = Math.max(2, h[1].length); html += `<h${n}>${inline(h[2])}</h${n}>`; i++; continue; }
    if (/^\s*\|/.test(l)) {
      const rows = []; while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = r => r.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => inline(c.trim().replace(/\\\|/g, '|')));
      const body = rows.filter(r => !/^\s*\|[\s:|-]+\|\s*$/.test(r));
      html += '<div class="tablewrap"><table><thead><tr>' + cells(body[0]).map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>' +
        body.slice(1).map(r => '<tr>' + cells(r).map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
      continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
      const ordered = /^\s*\d+\./.test(l); let items = '';
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) items += `<li>${inline(lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, ''))}</li>`;
      html += ordered ? `<ol>${items}</ol>` : `<ul>${items}</ul>`; continue;
    }
    if (/^>\s?/.test(l)) { let q = ''; while (i < lines.length && /^>\s?/.test(lines[i])) q += lines[i++].replace(/^>\s?/, '') + ' '; html += `<blockquote>${inline(q)}</blockquote>`; continue; }
    if (!l.trim()) { i++; continue; }
    let para = ''; while (i < lines.length && lines[i].trim() && !/^(#|```|\s*\||\s*[-*]\s|\s*\d+\.\s|>)/.test(lines[i])) para += lines[i++] + ' ';
    html += `<p>${inline(para.trim())}</p>`;
  }
  return html;
}

function learnTopics() {
  const order = [...new Set([...lessons.map(l => l.topic), ...allTopics()])];
  return order;
}
function renderLearn() {
  const list = $('learn-list'); list.innerHTML = '';
  learnTopics().forEach(t => {
    const ls = lessons.filter(l => l.topic === t);
    const read = ls.filter(l => state.read && state.read[l.id]).length;
    const qs = bank.filter(q => q.topic === t);
    const mastered = qs.filter(q => cardState(q.id).box >= MASTERED_BOX).length;
    const b = el('button', { className: 'card topic-row' });
    b.append(el('strong', {}, t));
    b.append(el('small', { className: 'muted' },
      `${ls.length ? `${read}/${ls.length} lessons read` : 'No lessons yet'}${qs.length ? ` · ${mastered}/${qs.length} questions mastered` : ''}`));
    b.onclick = () => openTopic(t);
    list.append(b);
  });
}
function openTopic(t) {
  currentTopic = t;
  $('topic-title').textContent = t;
  const box = $('topic-lessons'); box.innerHTML = '';
  lessons.filter(l => l.topic === t).forEach(l => {
    const b = el('button', { className: 'card lesson-row' + (state.read && state.read[l.id] ? ' done' : '') });
    b.append(el('span', {}, (state.read && state.read[l.id] ? '✓ ' : '') + l.title));
    if (l.syllabus) b.append(el('small', { className: 'tag' }, l.syllabus));
    b.onclick = () => openLesson(l);
    box.append(b);
  });
  const ports = $('topic-ports'); ports.innerHTML = '';
  const rows = services.filter(s => s.area === t).sort((a, b) => Number(a.port) - Number(b.port));
  $('topic-ports-wrap').classList.toggle('hidden', !rows.length);
  rows.forEach(s => {
    const d = el('details', { className: 'port-row' });
    const sum = el('summary');
    sum.append(el('span', { className: 'pnum' }, s.port), el('span', { className: 'pproto' }, s.proto), el('span', {}, s.service));
    d.append(sum, el('p', {}, s.attacker + '.'));
    const c = el('pre'); c.append(el('code', {}, s.enum.split('; ').join('\n'))); d.append(c);
    ports.append(d);
  });
  $('topic-drill').classList.toggle('hidden', !bank.some(q => q.topic === t));
  showView('topic');
}
async function openLesson(l) {
  $('lesson-body').innerHTML = '<p class="muted">Loading…</p>';
  showView('lesson');
  try {
    const md = await fetch(`data/lessons/${l.file}`).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); });
    $('lesson-body').innerHTML = markdown(md);
    state.read = state.read || {}; state.read[l.id] = Date.now(); save();
  } catch (e) { $('lesson-body').innerHTML = `<p>Could not load ${esc(l.file)}.</p>`; }
  $('lesson-drill').classList.toggle('hidden', !bank.some(q => q.topic === l.topic));
}
function drillTopic() { state.settings.topics = [currentTopic]; state.settings.modes = []; save(); startSession(); }
$('topic-back').onclick = () => showView('learn');
$('lesson-back').onclick = () => openTopic(currentTopic);
$('topic-drill').onclick = drillTopic;
$('lesson-drill').onclick = drillTopic;

// ---------- wiring ----------
document.querySelectorAll('nav button').forEach(b => (b.onclick = () => { session = null; showView(b.dataset.view); }));
$('start').onclick = startSession;
$('done-again').onclick = startSession;
$('drill-quit').onclick = () => (session && session.i > 0 ? finish() : showView('home'));
$('q-next').onclick = next;
$('q-typed').onsubmit = e => { e.preventDefault(); if (!session.answered) answer($('q-input').value); };

async function init() {
  const [s, q, l] = await Promise.all(['data/services.csv', 'data/questions.csv', 'data/lessons.csv'].map(u => fetch(u).then(r => (r.ok ? r.text() : ''))));
  services = parseCSV(s);
  lessons = l ? parseCSV(l).filter(x => x.id && x.file) : [];
  bank = buildBank(services, parseCSV(q));
  showView('home');
}
init();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
