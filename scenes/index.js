// Every term's "Watch it happen" picture, by lesson id.
import {scenes as a} from './set-a.js';
import {scenes as b} from './set-b.js';
import {scenes as c} from './set-c.js';
import {scenes as d} from './set-d.js';

export const scenes = {...a, ...b, ...c, ...d};
export const drawScene = (id, stage, progress, context = {}) => scenes[id] ? scenes[id](stage, progress, context) : '';
