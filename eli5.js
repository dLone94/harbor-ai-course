// The "How simple?" levels. Texts live in explanations.js: five a child can follow,
// simple in plain adult words, detail for the fuller picture.
import {explanations} from './explanations.js';
export const explainLevels = [
  {id: 'five', label: 'Like I’m 5', kicker: 'Explained like you’re 5'},
  {id: 'simple', label: 'Simple', kicker: 'In simple words'},
  {id: 'detail', label: 'More detail', kicker: 'In more detail'}
];
export const defaultExplainLevel = 'five';
export const eli5 = Object.fromEntries(Object.entries(explanations).map(([id, levels]) => [id, levels.five]));
