import {createVirtualFileSystem,createDirectory,createTextFile,copyFile} from '../../../src/components/practical/virtualFileSystem.js';
import {solutions} from './solutions.js';
export function makeSolutionState(task){let state=createVirtualFileSystem(task.starterFiles);for(const f of solutions[task.id]){const parts=f.path.split('/');for(let i=1;i<parts.length;i++){const p=parts.slice(0,i).join('/');if(!state[p])state=createDirectory(state,p);}state=f.assetId?copyFile(state,f.assetId,f.path):createTextFile(state,f.path,f.content);}return state;}
