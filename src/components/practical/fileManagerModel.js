import { createDirectory, createTextFile, copyFile, moveEntry, deleteEntry, writeTextFile } from './virtualFileSystem.js';

export function listTree(state) {
  const children = new Map();
  for (const path of Object.keys(state)) {
    const parent = parentPath(path);
    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push(path);
  }
  const rows = [];
  function visit(parent, depth) {
    const paths = children.get(parent) || [];
    paths.sort((a, b) => Number(state[b].kind === 'directory') - Number(state[a].kind === 'directory') || (a < b ? -1 : a > b ? 1 : 0));
    for (const path of paths) {
      rows.push({ path, name: path.split('/').at(-1), depth, ...state[path] });
      if (state[path].kind === 'directory') visit(path, depth + 1);
    }
  }
  visit('', 0);
  return rows;
}
export const parentPath = path => path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : '';
export function suggestedFolder(state, selected) {
  if (!Object.hasOwn(state, selected)) return '';
  return state[selected].kind === 'directory' ? selected + '/' : (parentPath(selected) ? parentPath(selected) + '/' : '');
}
export function applyFileAction(state, selected, action, value, recursive = false) {
  switch (action) {
    case 'folder': return { state: createDirectory(state, value), selected: value };
    case 'file': return { state: createTextFile(state, value), selected: value };
    case 'copy': return { state: copyFile(state, selected, value), selected: value };
    case 'move': return { state: moveEntry(state, selected, value), selected: value };
    case 'rename': {
      if (!value || value.includes('/')) throw new Error('Name must not contain a slash');
      const folder = parentPath(selected);
      const target = folder ? `${folder}/${value}` : value;
      return { state: moveEntry(state, selected, target), selected: target };
    }
    case 'delete': {
      const next = deleteEntry(state, selected, { recursive });
      const parent = parentPath(selected);
      return { state: next, selected: Object.hasOwn(next, parent) ? parent : '' };
    }
    case 'write': return { state: writeTextFile(state, selected, value), selected };
    default: throw new Error('Unknown action');
  }
}
