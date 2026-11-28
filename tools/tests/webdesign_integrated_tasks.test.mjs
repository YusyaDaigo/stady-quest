import test from 'node:test';
import assert from 'node:assert/strict';
import {virtualTasks} from '../../src/exams/webdesign/practical/virtualTasks.js';
import {validateIntegratedTask} from '../../src/components/practical/taskIntegration.js';
import {createVirtualFileSystem} from '../../src/components/practical/virtualFileSystem.js';
import {makeSolutionState} from '../qa/step85-task-integration/solutionState.js';
for(const task of virtualTasks){test(task.id+' valid rubric and isolated starter / solution',()=>{assert.equal(validateIntegratedTask(task),task);const a=createVirtualFileSystem(task.starterFiles),b=makeSolutionState(task);assert(!Object.keys(a).some(p=>p.startsWith(task.target+'/')));assert(b[task.target+'/index.html']);assert.equal(task.reviewStatus,'pending_review');assert.equal(task.timeLimitSeconds,720);});}
test('six unique tasks and 100 points each',()=>{assert.equal(new Set(virtualTasks.map(t=>t.id)).size,6);for(const t of virtualTasks)assert.equal(t.checks.reduce((n,c)=>n+c.points,0)+t.layouts.flatMap(l=>l.checks).reduce((n,c)=>n+c.points,0),100);});
test('invalid totals and duplicate IDs rejected',()=>{const t=structuredClone(virtualTasks[0]);t.checks[0].points++;assert.throws(()=>validateIntegratedTask(t));t.checks[0].points--;t.checks[1].id=t.checks[0].id;assert.throws(()=>validateIntegratedTask(t));});
