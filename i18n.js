// Interface languages. English (US) is the source text in every module; other
// languages load a dictionary on demand and translate what is rendered, so the
// string-template views stay unchanged. Originals are kept to switch back.
export const languages = [
  {id: 'en', label: 'EN', name: 'English (US)', htmlLang: 'en-US'},
  {id: 'bg', label: 'БГ', name: 'Български', htmlLang: 'bg'}
];
const loaders = {bg: () => import('./locales/bg.js')};
const ATTRIBUTES = ['aria-label', 'placeholder', 'title', 'alt'];
// Code samples, user input and the decorative canvas keep their own text.
const SKIP = 'script, style, code, kbd, samp, [data-no-translate]';

let language = 'en', dictionary = null, patterns = [], observer = null;
const originalText = new WeakMap(), lastText = new WeakMap(), originalAttributes = new WeakMap();

export const currentLanguage = () => language;
export const isLanguage = (id) => languages.some((item) => item.id === id);
export function preferredLanguage() {
  try { return (navigator.languages || [navigator.language]).some((code) => /^bg\b/i.test(code || '')) ? 'bg' : 'en'; } catch { return 'en'; }
}

// Translate one string: exact entry, whitespace-normalized entry, a pattern, or line by line.
export function t(text) {
  if (!dictionary || typeof text !== 'string' || !/[A-Za-z]/.test(text)) return text;
  const [, lead, core, trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
  if (!core) return text;
  const found = lookup(core);
  if (found !== undefined) return lead + found + trail;
  if (core.includes('\n')) {
    const lines = core.split('\n');
    const translated = lines.map((line) => t(line));
    if (translated.some((line, i) => line !== lines[i])) return lead + translated.join('\n') + trail;
  }
  return text;
}
function lookup(core) {
  if (dictionary.has(core)) return dictionary.get(core);
  const collapsed = core.replace(/\s+/g, ' ');
  if (collapsed !== core && dictionary.has(collapsed)) return dictionary.get(collapsed);
  for (const [pattern, replace] of patterns) {
    const match = pattern.exec(core);
    if (match) return replace(match, t);
  }
  return undefined;
}

function skipped(node) {
  const element = node.nodeType === 1 ? node : node.parentElement;
  return !element || Boolean(element.closest(SKIP));
}
function translateTextNode(node) {
  if (skipped(node)) return;
  if (lastText.get(node) === node.data) return;
  const source = node.data, translated = t(source);
  if (translated === source) return;
  originalText.set(node, source);
  lastText.set(node, translated);
  node.data = translated;
}
function translateAttributes(element) {
  if (skipped(element)) return;
  for (const name of ATTRIBUTES) {
    const value = element.getAttribute(name);
    if (!value) continue;
    const saved = originalAttributes.get(element) || {};
    if (saved[name]?.translated === value) continue;
    const translated = t(value);
    if (translated === value) continue;
    saved[name] = {source: value, translated};
    originalAttributes.set(element, saved);
    element.setAttribute(name, translated);
  }
}
function translateTree(root) {
  if (root.nodeType === 3) return translateTextNode(root);
  if (root.nodeType !== 1 || skipped(root)) return;
  translateAttributes(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) node.nodeType === 3 ? translateTextNode(node) : translateAttributes(node);
}
function restoreTree(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let node = walker.currentNode; node; node = walker.nextNode()) {
    if (node.nodeType === 3 && originalText.has(node) && lastText.get(node) === node.data) node.data = originalText.get(node);
    const saved = node.nodeType === 1 && originalAttributes.get(node);
    if (saved) for (const [name, {source, translated}] of Object.entries(saved)) if (node.getAttribute(name) === translated) node.setAttribute(name, source);
  }
}
function watch() {
  observer ??= new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'characterData') translateTextNode(record.target);
      else if (record.type === 'attributes') translateAttributes(record.target);
      else record.addedNodes.forEach(translateTree);
    }
  });
  observer.observe(document.documentElement, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES});
}

// Switch the interface language; resolves once the page has been translated or restored.
export async function setLanguage(id) {
  const next = isLanguage(id) ? id : 'en';
  if (next === 'en') {
    observer?.disconnect();
    dictionary = null; patterns = []; language = 'en';
    restoreTree(document.documentElement);
  } else {
    const locale = await loaders[next]();
    dictionary = new Map(Object.entries(locale.strings));
    patterns = locale.patterns || [];
    language = next;
    translateTree(document.documentElement);
    watch();
  }
  document.documentElement.lang = languages.find((item) => item.id === language).htmlLang;
  return language;
}
