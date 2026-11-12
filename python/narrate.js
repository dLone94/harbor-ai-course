// One plain sentence for each thing a line of Python just did. The page shows these while the
// learner steps through a program. Every sentence is a template; the {pieces} are code or values.
export const SAY = {
  assignNew: 'Saves {value} under the name {name}.',
  assignChange: '{name} changes from {before} to {value}.',
  assignSame: '{name} is set to {value} again.',
  store: 'Puts {value} into {name} at {key}.',
  print: 'Shows {text} in the output.',
  printEmpty: 'Shows an empty line in the output.',
  input: 'Asks {prompt} and waits. The answer typed is {answer}. It arrives as text.',
  inputBare: 'Waits for an answer. The answer typed is {answer}. It arrives as text.',
  ifTrue: 'The condition is True, so the indented lines under it run.',
  ifFalse: 'The condition is False, so the indented lines under it are skipped.',
  whileTrue: 'The condition is True, so the lines inside the loop run.',
  whileFalse: 'The condition is False, so the loop stops.',
  else: 'Nothing above was True, so the lines under else run.',
  loop: 'The loop takes the next value: {name} is now {value}.',
  loopEnd: 'No values are left, so the loop is finished.',
  call: 'Jumps into the function {name}.',
  callWith: 'Jumps into the function {name} with {args}.',
  return: '{name} gives back {value}. Python returns to the line that called it.',
  returnNone: 'The function {name} is finished. Python returns to the line that called it.',
  break: 'break leaves the loop right now.',
  continue: 'continue skips to the next turn of the loop.',
  def: 'Python learns the function {name}. Its lines wait until the function is called.',
  changed: '{name} is now {value}.',
  plain: 'This line runs.'
};

const repr = (text) => JSON.stringify(String(text ?? ''));
const say = (id, values = {}) => ({id, text: SAY[id], values});

// Sentences for one moment of a run (see check.js). `lineText` is the source line, `before` the memory before it.
export function narrate(moment, lineText = '', before = []) {
  const out = [];
  for (const event of moment.events) {
    switch (event.event) {
      case 'assign': out.push(event.before == null ? say('assignNew', event) : event.before === event.value ? say('assignSame', event) : say('assignChange', event)); break;
      case 'store': out.push(say('store', {name: event.name ?? 'it', key: event.key, value: event.value})); break;
      case 'print': out.push(event.text === '' ? say('printEmpty') : say('print', {text: event.text})); break;
      case 'input': out.push(event.prompt ? say('input', {prompt: repr(event.prompt.trim()), answer: repr(event.answer)}) : say('inputBare', {answer: repr(event.answer)})); break;
      case 'branch': out.push(say(`${event.keyword === 'while' ? 'while' : 'if'}${event.result ? 'True' : 'False'}`)); break;
      case 'else': out.push(say('else')); break;
      case 'loop': out.push(say('loop', event)); break;
      case 'loop-end': out.push(say('loopEnd')); break;
      case 'call': out.push(event.args?.length ? say('callWith', {name: event.name, args: event.args.map((arg) => `${arg.name} = ${arg.value}`).join(', ')}) : say('call', event)); break;
      case 'return': out.push(event.value === 'None' ? say('returnNone', event) : say('return', event)); break;
      case 'break': out.push(say('break')); break;
      case 'continue': out.push(say('continue')); break;
    }
  }
  if (out.length) return out;
  const def = /^\s*def\s+(\w+)/.exec(lineText);
  if (def) return [say('def', {name: def[1]})];
  // No report from the runner (a line such as names.append("Ana")): say what changed in memory.
  const old = new Map(before.map((item) => [`${item.scope || ''}:${item.name}`, item.value]));
  for (const item of moment.vars || []) if (item.kind !== 'function' && old.has(`${item.scope || ''}:${item.name}`) && old.get(`${item.scope || ''}:${item.name}`) !== item.value) out.push(say('changed', item));
  return out.length ? out : [say('plain')];
}
