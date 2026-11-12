// The Python course: lessons in teaching order. Each file in ./lessons explains its format at the top of 01-print.js.
import print from './lessons/01-print.js';
import numbers from './lessons/02-numbers.js';

export const lessons = [print, numbers];
export const totalSteps = lessons.reduce((sum, lesson) => sum + lesson.steps.length, 0);
export const KIND_LABEL = {learn: 'Learn', predict: 'Read code', write: 'Write code', fix: 'Fix the bug'};
export const kindOf = (step) => step.kind === 'write' && step.fix ? 'fix' : step.kind;
