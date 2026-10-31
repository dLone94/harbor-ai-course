// Prepared teaching examples: no network requests, credentials, or model calls.
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const graphemes = text => typeof Intl.Segmenter === 'function'
  ? Array.from(new Intl.Segmenter(undefined, {granularity:'grapheme'}).segment(text), item => item.segment)
  : Array.from(text);

/** A lossless, deliberately approximate splitter, not a model's vocabulary. */
export function splitTeachingTokens(value) {
  const text = String(value ?? '');
  const characters = graphemes(text);
  const groups = [];
  const kind = char => /^\s+$/u.test(char) ? 'space' : /^[\p{L}\p{M}]+$/u.test(char) ? 'word' : /^\p{N}+$/u.test(char) ? 'number' : 'symbol';
  for (const character of characters) {
    const type = kind(character), last = groups.at(-1);
    if (last?.type === type && type !== 'symbol') last.parts.push(character);
    else groups.push({type, parts:[character]});
  }
  const tokens = [];
  let spaces = '';
  for (const group of groups) {
    if (group.type === 'space') { spaces += group.parts.join(''); continue; }
    const width = group.type === 'word' ? 4 : group.type === 'number' ? 3 : 1;
    for (let i = 0; i < group.parts.length; i += width) {
      tokens.push(spaces + group.parts.slice(i, i + width).join(''));
      spaces = '';
    }
  }
  if (spaces) tokens.push(spaces);
  return {tokens, characterCount:characters.length};
}

export const apiPresets = Object.freeze({
  summary: {
    label:'Summarize article',
    prompt:'Summarize this article in one sentence.',
    text:'The library opens a quiet study room on Monday. It has twelve desks and is open from 9 am to 5 pm.',
    output:'A twelve-desk quiet study room opens at the library on Monday, from 9 am to 5 pm.'
  },
  actions: {
    label:'Extract 3 action items',
    prompt:'Extract three action items from these meeting notes.',
    text:'Maya will draft the welcome email. Noah will test the sign-up form. Priya will check the launch checklist.',
    output:'1. Maya: draft the welcome email.\n2. Noah: test the sign-up form.\n3. Priya: check the launch checklist.'
  }
});

export function simulateApiRequest(presetId = 'summary', includeKey = true) {
  const preset = Object.hasOwn(apiPresets, presetId) ? apiPresets[presetId] : apiPresets.summary;
  const request = {
    method:'POST', path:'/v1/responses',
    headers:{'Content-Type':'application/json', ...(includeKey ? {Authorization:'Bearer demo-key-not-a-real-secret'} : {})},
    body:{model:'harbor-demo', input:`${preset.prompt}\n\n${preset.text}`}
  };
  if (!includeKey) return {
    request, status:401, label:'401 Unauthorized',
    response:{error:{code:'missing_api_key', message:'No valid API key was included. The server did not run the request.'}}
  };
  const input = splitTeachingTokens(request.body.input).tokens.length;
  const output = splitTeachingTokens(preset.output).tokens.length;
  return {
    request, status:200, label:'200 OK',
    response:{output_text:preset.output, usage:{input_tokens:input, output_tokens:output, total_tokens:input + output}}
  };
}

export const temperaturePrompt = 'Suggest a title for a community gardening newsletter.';
const completions = [
  {threshold:0.2, tone:'Focused / predictable', text:'Community Garden News', explanation:'A familiar, straightforward title. Lower temperature generally favors more likely next pieces of text.'},
  {threshold:0.5, tone:'A little variety', text:'This Week in Our Garden', explanation:'Still direct, with a different phrasing. Temperature affects how varied the next-piece choices can be.'},
  {threshold:0.8, tone:'Playful / exploratory', text:'The Neighborhood Sprout', explanation:'A more playful title. Higher temperature gives less likely next pieces of text more of a chance.'},
  {threshold:1, tone:'Creative / wild', text:'Lettuce Tell You: Dispatches from the Dirt', explanation:'An unexpected title can be useful for brainstorming. It can also be awkward or unsuitable for your audience.'}
];
export function temperatureCompletion(value) {
  const parsed = Number(value), temperature = Number.isFinite(parsed) ? Math.min(1, Math.max(0, parsed)) : 0;
  return {temperature, ...completions.find(item => temperature <= item.threshold)};
}

export const companyFactSheet = Object.freeze([
  'Harbor Studio reimburses up to $40 per month for home internet.',
  'Employees must submit a receipt by the fifth day of the next month.',
  'The policy applies to full-time employees.'
]);
export function ragAnswer(attached) {
  return attached ? {
    grounded:true,
    answer:'Harbor Studio reimburses up to $40 per month for home internet.',
    evidence:companyFactSheet[0],
    label:'Answer grounded in the supplied fact sheet'
  } : {
    grounded:false,
    answer:'Harbor Studio reimburses $100 per month for home internet, with no receipt needed.',
    evidence:null,
    label:'Fabricated example — this policy is false'
  };
}

const sandboxIds = new Set(['api', 'api-keys', 'tokens', 'temperature', 'rag', 'hallucinations']);
const intro = (id, title, body) => `<section class="micro-sandbox" data-micro-sandbox="${id}" aria-labelledby="sandbox-title-${id}"><div class="sandbox-heading"><p class="eyebrow">Try the idea</p><h2 id="sandbox-title-${id}">${title}</h2><p>${body}</p></div><p class="sandbox-local"><span aria-hidden="true">◉</span> Runs in this browser. No account, no paid AI calls, and nothing is sent.</p>`;

function apiMarkup(id) {
  return intro(id, 'Send a pretend AI request', 'Choose a job, then see how an API key changes the reply. These are prepared examples, so you never need a real key.') + `
    <div class="sandbox-controls">
      <label for="sandbox-${id}-preset">Preset prompt<select id="sandbox-${id}-preset" data-api-preset>${Object.entries(apiPresets).map(([key, item]) => `<option value="${key}">${escapeHtml(item.label)}</option>`).join('')}</select></label>
      <label class="sandbox-toggle" for="sandbox-${id}-key"><input type="checkbox" role="switch" id="sandbox-${id}-key" data-api-key checked><span>Include Valid API Key<small>A pretend key for this example</small></span></label>
      <button type="button" class="primary" data-api-send>Send Request <span aria-hidden="true">→</span></button>
    </div>
    <div class="sandbox-trip" aria-hidden="true"><span>Your app</span><div class="sandbox-route"><span class="sandbox-packet">{ JSON }</span></div><span>AI server</span></div>
    <div class="sandbox-pair"><section class="sandbox-code-card"><h3>Request →</h3><pre tabindex="0" aria-label="Mock JSON request"><code data-api-request>${escapeHtml(JSON.stringify(simulateApiRequest().request, null, 2))}</code></pre></section><section class="sandbox-code-card"><h3>← Response</h3><p data-api-status class="sandbox-status" role="status">Ready when you are.</p><pre tabindex="0" aria-label="Mock JSON response"><code data-api-response>No request sent yet.</code></pre></section></div>
    <p data-api-explanation class="sandbox-explanation">A key lets a server identify who is asking and apply access or usage limits. Real secret keys belong on your backend, never in a public web page.</p>
    <p class="small">This demonstrates one common API shape. Providers differ. The displayed token usage is a teaching estimate, not a provider measurement.</p>
  </section>`;
}

function tokenMarkup(id) {
  return intro(id, 'Split a sentence into pieces', 'Type something and watch its pieces change. A token can be a whole word, part of a word, punctuation, or space attached to text.') + `
    <label for="sandbox-token-text">Your sentence</label><textarea id="sandbox-token-text" data-token-input data-keep-text rows="3" maxlength="4000" spellcheck="false">AI helps me learn.</textarea>
    <div class="sandbox-counts" role="status" aria-live="polite" aria-atomic="true"><span><strong data-character-count>18</strong> characters</span><span><strong data-token-count>0</strong> estimated tokens</span></div>
    <div class="sandbox-tokens" data-token-pills role="list" aria-label="Estimated token pieces"></div>
    <p class="sandbox-explanation">Spaces stay attached to the next piece where possible; a final space gets its own pill. Try “unbelievable”, punctuation, or an emoji.</p>
    <p class="small">Approximate teaching splitter: word pieces are at most four characters here. Real tokenizers use learned vocabularies and split differently by model and language. Do not use this count to estimate a bill or check a model’s limit. Input is limited to 4,000 characters for a responsive demo.</p>
  </section>`;
}

function temperatureMarkup(id) {
  const example = temperatureCompletion(0);
  return intro(id, 'Turn the creativity dial', 'Keep the prompt the same. Move the slider to explore four prepared styles of answer.') + `
    <div class="sandbox-prompt"><span class="eyebrow">Same prompt</span><p>${temperaturePrompt}</p></div>
    <label class="sandbox-slider-label" for="sandbox-temperature">Temperature <output for="sandbox-temperature" data-temperature-value>0.0</output></label>
    <input type="range" id="sandbox-temperature" data-temperature-slider min="0" max="1" step="0.1" value="0" aria-describedby="sandbox-temperature-scale">
    <div class="sandbox-slider-scale" id="sandbox-temperature-scale"><span>0.0 · Focused / predictable</span><span>1.0 · Creative / wild</span></div>
    <div class="sandbox-completion" aria-live="polite" aria-atomic="true"><span class="eyebrow" data-temperature-tone>${example.tone}</span><p data-temperature-text>${example.text}</p><p class="small" data-temperature-explanation>${example.explanation}</p></div>
    <p class="sandbox-explanation">This slider selects fixed examples; it does not sample a real model. In a real system, temperature changes the spread of possible next tokens (pieces of text), not the model’s knowledge. Low temperature does not guarantee a true or identical answer.</p>
  </section>`;
}

function ragMarkup(id) {
  return intro(id, 'Compare guessing with an open book', 'Ask about a fictional company’s internet allowance, then attach its policy as evidence.') + `
    <div class="sandbox-prompt"><span class="eyebrow">Question</span><p>How much does Harbor Studio reimburse for home internet each month?</p></div>
    <label class="sandbox-toggle" for="sandbox-${id}-rag"><input id="sandbox-${id}-rag" data-rag-toggle type="checkbox" role="switch"><span>Attach Company Fact Sheet (RAG)<small>Give the answer a source to work from</small></span></label>
    <div class="sandbox-pair"><section class="sandbox-facts"><h3>Company fact sheet</h3><p data-rag-source-status class="small">Not attached to the question</p><ol>${companyFactSheet.map((fact, index) => `<li>${index === 0 ? `<span data-rag-evidence>${escapeHtml(fact)}</span>` : escapeHtml(fact)}</li>`).join('')}</ol></section><section class="sandbox-answer"><h3>Prepared AI answer</h3><p class="sandbox-status is-error" data-rag-label role="status">${ragAnswer(false).label}</p><p class="sandbox-answer-text" data-rag-answer>${escapeHtml(ragAnswer(false).answer)}</p><p class="small" data-rag-citation>No supporting source. Do not use this made-up policy.</p></section></div>
    <p class="sandbox-explanation">The false answer is deliberately written for this lesson; an AI without a source might also say “I don’t know.” RAG means finding relevant material and supplying it with the question. Check that the source is current and that the answer actually follows it; retrieval reduces risk but cannot guarantee truth.</p>
  </section>`;
}

export function sandboxMarkup(id) {
  if (!sandboxIds.has(id)) return '';
  if (id === 'api' || id === 'api-keys') return apiMarkup(id);
  if (id === 'tokens') return tokenMarkup(id);
  if (id === 'temperature') return temperatureMarkup(id);
  return ragMarkup(id);
}

export function mountSandbox(container, id, {reduced = () => false} = {}) {
  const root = container?.matches?.(`[data-micro-sandbox="${id}"]`) ? container : container?.querySelector?.(`[data-micro-sandbox="${id}"]`);
  if (!root) return {dispose(){}, setReduced(){}};
  const controller = new AbortController();
  const listen = (element, event, listener) => element.addEventListener(event, listener, {signal:controller.signal});
  let timer = null, pendingFinish = null, disposed = false;
  const motionReduced = () => root.classList.contains('sandbox-reduced') || reduced();
  root.classList.toggle('sandbox-reduced', reduced());
  if (id === 'api' || id === 'api-keys') {
    const preset = root.querySelector('[data-api-preset]'), key = root.querySelector('[data-api-key]'), send = root.querySelector('[data-api-send]');
    const request = root.querySelector('[data-api-request]'), response = root.querySelector('[data-api-response]'), status = root.querySelector('[data-api-status]'), explanation = root.querySelector('[data-api-explanation]');
    const preview = () => { request.textContent = JSON.stringify(simulateApiRequest(preset.value, key.checked).request, null, 2); };
    const changeRequest = () => {
      preview();
      status.classList.remove('is-error', 'is-success');
      status.textContent = 'Request changed. Send it to see the response.';
      response.textContent = 'This request has not been sent yet.';
      explanation.textContent = 'The preview has changed. Send this request to see whether the pretend server accepts it. Real secret keys belong on your backend, never in a public web page.';
    };
    listen(preset, 'change', changeRequest); listen(key, 'change', changeRequest);
    listen(send, 'click', () => {
      if (pendingFinish || disposed) return;
      const result = simulateApiRequest(preset.value, key.checked);
      preview();
      preset.disabled = key.disabled = send.disabled = true;
      root.setAttribute('aria-busy', 'true'); root.classList.add('is-sending');
      status.classList.remove('is-error', 'is-success'); status.textContent = 'Sending the pretend request…'; response.textContent = 'Waiting for the prepared response…';
      pendingFinish = () => {
        if (disposed) return;
        if (timer !== null) clearTimeout(timer);
        timer = null; pendingFinish = null;
        root.classList.remove('is-sending'); root.removeAttribute('aria-busy');
        preset.disabled = key.disabled = send.disabled = false;
        response.textContent = JSON.stringify(result.response, null, 2);
        status.textContent = result.label;
        status.classList.toggle('is-error', result.status === 401); status.classList.toggle('is-success', result.status === 200);
        explanation.textContent = result.status === 200
          ? 'The pretend server accepted the key and returned an answer. Usage counts both the input and the output. In a real app, send secret keys from a backend you control.'
          : 'No valid key, so this server returns 401 Unauthorized before doing the AI work. Keys identify the caller and help protect access and usage. Turn the pretend key on and try again; never paste a real key here.';
      };
      if (motionReduced()) pendingFinish();
      else timer = setTimeout(() => pendingFinish?.(), 850);
    });
  } else if (id === 'tokens') {
    const input = root.querySelector('[data-token-input]'), pills = root.querySelector('[data-token-pills]');
    const update = () => {
      const {tokens, characterCount} = splitTeachingTokens(input.value);
      root.querySelector('[data-character-count]').textContent = characterCount;
      root.querySelector('[data-token-count]').textContent = tokens.length;
      pills.replaceChildren();
      const fragment = document.createDocumentFragment();
      tokens.forEach((token, i) => {
        const pill = document.createElement('span'); pill.className = `sandbox-token token-color-${i % 6}`;
        pill.setAttribute('role', 'listitem');
        pill.dataset.keepText = '';
        pill.textContent = token.replace(/ /g, '·').replace(/\n/g, '↵').replace(/\t/g, '⇥');
        pill.title = `Piece ${i + 1}: ${JSON.stringify(token)}`;
        pill.setAttribute('aria-label', `Piece ${i + 1}: ${JSON.stringify(token)}`);
        fragment.append(pill);
      });
      if (!tokens.length) { const empty = document.createElement('span'); empty.className = 'small'; empty.textContent = 'Type a sentence to see its pieces.'; fragment.append(empty); }
      pills.append(fragment);
    };
    listen(input, 'input', update); update();
  } else if (id === 'temperature') {
    const slider = root.querySelector('[data-temperature-slider]');
    const update = () => {
      const example = temperatureCompletion(slider.value);
      root.querySelector('[data-temperature-value]').textContent = example.temperature.toFixed(1);
      root.querySelector('[data-temperature-tone]').textContent = example.tone;
      root.querySelector('[data-temperature-text]').textContent = example.text;
      root.querySelector('[data-temperature-explanation]').textContent = example.explanation;
      slider.setAttribute('aria-valuetext', `${example.temperature.toFixed(1)}, ${example.tone}`);
    };
    listen(slider, 'input', update); update();
  } else {
    const toggle = root.querySelector('[data-rag-toggle]');
    const update = () => {
      const result = ragAnswer(toggle.checked);
      root.querySelector('[data-rag-answer]').textContent = result.answer;
      const label = root.querySelector('[data-rag-label]'); label.textContent = result.label;
      label.classList.toggle('is-error', !result.grounded); label.classList.toggle('is-success', result.grounded);
      const evidence = root.querySelector('[data-rag-evidence]'); evidence.classList.toggle('is-retrieved', result.grounded);
      root.querySelector('[data-rag-source-status]').textContent = result.grounded ? 'Attached · highlighted sentence retrieved for this question' : 'Not attached to the question';
      root.querySelector('[data-rag-citation]').textContent = result.grounded ? 'Source: Company fact sheet, sentence 1. The $40 amount matches the retrieved sentence.' : 'No supporting source. Do not use this made-up policy.';
    };
    listen(toggle, 'change', update); update();
  }
  return {
    setReduced(value) { root.classList.toggle('sandbox-reduced', !!value); if (value && pendingFinish) pendingFinish(); },
    dispose() { disposed = true; controller.abort(); if (timer !== null) clearTimeout(timer); pendingFinish = null; }
  };
}
