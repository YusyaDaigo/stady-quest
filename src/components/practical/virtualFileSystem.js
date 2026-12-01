// Pure, in-memory model. No browser storage, OS file access or network.
// Directory entries are explicit so empty folders can be assessed later.
const MAX_ENTRIES = 256;
const MAX_CONTENT = 3000000;
const TEXT_EXT = new Set(["html", "htm", "css", "txt"]);
const IMAGE_EXT = new Set(["png", "jpg", "jpeg", "webp", "gif", "avif"]);
const RESERVED = new Set(["__proto__", "prototype", "constructor"]);
const own = (obj, key) => Object.hasOwn(obj, key);
const parent = (path) => path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
const extension = (path) => path.split("/").at(-1).split(".").at(-1).toLowerCase();
const beneath = (path, root) => path === root || path.startsWith(`${root}/`);

export function validateVirtualPath(path) {
  if (typeof path !== "string" || !path || path.length > 240 ||
      path.split("/").some((part) => !/^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,79}$/.test(part) ||
        part.endsWith(".") || RESERVED.has(part.toLowerCase()))) {
    throw new Error("Invalid virtual path");
  }
  return path;
}

function checkContent(content) {
  if (typeof content !== "string" || content.length > MAX_CONTENT) throw new Error("Invalid file content");
}
function entry(state, path) {
  validateVirtualPath(path);
  if (!own(state, path)) throw new Error("Entry does not exist");
  return state[path];
}
function checkDestination(state, path) {
  validateVirtualPath(path);
  if (own(state, path)) throw new Error("Destination already exists");
  const folder = parent(path);
  if (folder && entry(state, folder).kind !== "directory") throw new Error("Parent is not a directory");
}
function checkCapacity(state, additional = 1) {
  if (Object.keys(state).length + additional > MAX_ENTRIES) throw new Error("Too many entries");
}
function freeze(state) {
  return Object.freeze(state);
}
function add(state, path, value) {
  checkDestination(state, path);
  checkCapacity(state);
  return freeze({ ...state, [path]: Object.freeze(value) });
}
export function createDirectory(state, path) {
  return add(state, path, { kind: "directory" });
}
export function createTextFile(state, path, content = "") {
  validateVirtualPath(path);
  if (!TEXT_EXT.has(extension(path))) throw new Error("Unsupported editable file type");
  checkContent(content);
  return add(state, path, { kind: "file", content, editable: true, assetId: null });
}
export function createVirtualFileSystem(starterFiles) {
  let state = freeze({});
  for (const file of starterFiles) {
    validateVirtualPath(file.path);
    const parts = file.path.split("/");
    for (let i = 1; i < parts.length; i++) {
      const folder = parts.slice(0, i).join("/");
      if (!own(state, folder)) state = createDirectory(state, folder);
      else if (entry(state, folder).kind !== "directory") throw new Error("File blocks directory");
    }
    checkContent(file.content);
    if (file.language === "image") {
      if (file.editable !== false || !IMAGE_EXT.has(extension(file.path))) throw new Error("Invalid supplied asset");
      // This records provenance only; preview must separately validate MIME and data URL.
      state = add(state, file.path, { kind: "file", content: file.content, editable: false, assetId: file.path });
    } else {
      if (!TEXT_EXT.has(extension(file.path))) throw new Error("Unsupported supplied file type");
      state = add(state, file.path, { kind: "file", content: file.content, editable: file.editable === true, assetId: null });
    }
  }
  return state;
}
export function writeTextFile(state, path, content) {
  const item = entry(state, path);
  if (item.kind !== "file" || !item.editable || !TEXT_EXT.has(extension(path))) throw new Error("File is read-only");
  checkContent(content);
  return freeze({ ...state, [path]: Object.freeze({ ...item, content }) });
}
function checkFileExtension(item, from, to) {
  if (item.kind !== "file") return;
  if (item.assetId !== null ? extension(from) !== extension(to) : !TEXT_EXT.has(extension(to))) {
    throw new Error("Unsupported destination file type");
  }
}
export function copyFile(state, from, to) {
  const item = entry(state, from);
  if (item.kind !== "file") throw new Error("Only files can be copied");
  validateVirtualPath(to);
  checkFileExtension(item, from, to);
  return add(state, to, item);
}
export function moveEntry(state, from, to) {
  const item = entry(state, from);
  validateVirtualPath(to);
  if (from === to) return state;
  if (item.kind === "directory" && beneath(to, from)) throw new Error("Cannot move folder into itself");
  checkDestination(state, to);
  const paths = Object.keys(state).filter((path) => beneath(path, from));
  const mapped = paths.map((path) => [path, validateVirtualPath(to + path.slice(from.length))]);
  for (const [oldPath, newPath] of mapped) {
    if (own(state, newPath)) throw new Error("Destination already exists");
    checkFileExtension(state[oldPath], oldPath, newPath);
  }
  const next = { ...state };
  for (const [oldPath, newPath] of mapped) {
    next[newPath] = state[oldPath];
    delete next[oldPath];
  }
  return freeze(next);
}
export function deleteEntry(state, path, { recursive = false } = {}) {
  entry(state, path);
  const paths = Object.keys(state).filter((key) => beneath(key, path));
  if (paths.length > 1 && !recursive) throw new Error("Directory is not empty");
  const next = { ...state };
  for (const key of paths) delete next[key];
  return freeze(next);
}
// Compatibility adapter for existing evaluateTask(task, files) API.
// No automatic URL rewriting: learners must repair relative links themselves.
export function toFileContents(state) {
  return Object.fromEntries(Object.entries(state).filter(([, item]) => item.kind === "file")
    .map(([path, item]) => [path, item.content]));
}
