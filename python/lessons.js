// The Python course: lessons in teaching order. Each file in ./lessons explains its format at the top of 01-print.js.
import print from './lessons/01-print.js';
import numbers from './lessons/02-numbers.js';
import variables from './lessons/03-variables.js';
import text from './lessons/04-text.js';
import input from './lessons/05-input.js';
import decisions from './lessons/06-decisions.js';
import lists from './lessons/07-lists.js';
import forLoops from './lessons/08-for-loops.js';
import whileLoops from './lessons/09-while-loops.js';
import functions from './lessons/10-functions.js';
import dictionaries from './lessons/11-dictionaries.js';
import projects from './lessons/12-projects.js';

export const lessons = [print, numbers, variables, text, input, decisions, lists, forLoops, whileLoops, functions, dictionaries, projects];
export const totalSteps = lessons.reduce((sum, lesson) => sum + lesson.steps.length, 0);
export const KIND_LABEL = {learn: 'Learn', predict: 'Read code', write: 'Write code', fix: 'Fix the bug', practice: 'Practice'};
// A practice step is an exercise of the practice set at the end of a lesson: short programs typed from scratch.
export const kindOf = (step) => step.practice ? 'practice' : step.kind === 'write' && step.fix ? 'fix' : step.kind;
