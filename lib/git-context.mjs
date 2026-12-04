import * as fsp from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';

export const DEFAULT_GIT_CACHE_TTL_MS = 12_000;
export const MAX_GIT_FILE_BYTES = 4096;
export const MAX_PARENT_DEPTH = 12;

const GIT_CACHE_LIMIT = 128;
const worktreeCache = new Map();

const OPERATION_MARKERS = [
  ['rebase-merge', 'rebase'],
  ['rebase-apply', 'rebase'],
  ['MERGE_HEAD', 'merge'],
  ['CHERRY_PICK_HEAD', 'cherry-pick'],
  ['REVERT_HEAD', 'revert'],
  ['BISECT_LOG', 'bisect']
];

function normalizeSlash(value = '') {
  return String(value || '').replace(/\\/g, '/');
}

function normalizePathKey(value = '') {
  const clean = normalizeSlash(value).replace(/\/+$/, '');
  return process.platform === 'win32' ? clean.toLowerCase() : clean;
}

function isAntigravityWorktreePath(targetPath = '') {
  return /\/worktrees\/[^/]+\/[^/]+\/?$/i.test(normalizeSlash(targetPath));
}

function inferWorktreeName(targetPath = '') {
  const clean = normalizeSlash(targetPath).replace(/\/+$/, '');
  return clean ? basename(clean) : '';
}

async function pathExists(filePath) {
  try {
    await fsp.lstat(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function readBoundedText(filePath, maxBytes = MAX_GIT_FILE_BYTES) {
  const cap = Number.isFinite(maxBytes) && maxBytes > 0
    ? Math.min(Math.floor(maxBytes), MAX_GIT_FILE_BYTES)
    : MAX_GIT_FILE_BYTES;
  let fh;
  try {
    fh = await fsp.open(filePath, 'r');
    const buf = Buffer.allocUnsafe(cap);
    const { bytesRead } = await fh.read(buf, 0, cap, 0);
    return bytesRead > 0 ? buf.toString('utf8', 0, bytesRead) : '';
  } catch {
    return '';
  } finally {
    if (fh) {
      try { await fh.close(); } catch {}
    }
  }
}

async function findNearestGitEntry(startPath) {
  let current = resolve(startPath);
  for (let depth = 0; depth < MAX_PARENT_DEPTH; depth++) {
    const candidate = join(current, '.git');
    try {
      const st = await fsp.lstat(candidate);
      if (st.isDirectory() || st.isFile()) {
        return { dotGit: candidate, gitRootPath: current, isFile: st.isFile() };
      }
    } catch { /* Continue upward within bounded depth. */ }
    const parent = dirname(current);
    if (!parent || parent === current) break;
    current = parent;
  }
  return null;
}

async function detectOperation(gitDir) {
  for (const [marker, op] of OPERATION_MARKERS) {
    if (await pathExists(join(gitDir, marker))) return op;
  }
  return '';
}

function parseHeadContent(rawHead = '') {
  const line = String(rawHead || '').split(/\r?\n/)[0]?.trim() || '';
  if (!line) return { branch: '', detached: false, headSha: '' };
  const refMatch = line.match(/^ref:\s*(.+)$/i);
  if (refMatch) {
    const ref = refMatch[1].trim();
    const branch = ref.startsWith('refs/heads/')
      ? ref.slice('refs/heads/'.length)
      : ref.replace(/^refs\//, '');
    return { branch, detached: false, headSha: '' };
  }
  if (/^[0-9a-f]{7,64}$/i.test(line)) {
    return { branch: '', detached: true, headSha: line.slice(0, 7) };
  }
  return { branch: line, detached: false, headSha: '' };
}

export function clearGitContextCache() {
  worktreeCache.clear();
}

export function gitContextSignature(git) {
  if (!git || typeof git !== 'object') return '';
  return [
    git.available ? 1 : 0,
    git.missing ? 1 : 0,
    git.isWorktree ? 1 : 0,
    git.worktreeName || '',
    git.repoName || '',
    git.folderName || '',
    git.branch || '',
    git.recordedBranch || '',
    git.detached ? 1 : 0,
    git.headSha || '',
    git.operation || '',
    git.path || ''
  ].join(':');
}

export async function inspectWorkspaceGit(workspacePath = '', {
  enabled = true,
  gitRootPath = '',
  recordedBranch = '',
  worktreeId = '',
  force = false,
  ttlMs = DEFAULT_GIT_CACHE_TTL_MS,
  now = Date.now()
} = {}) {
  if (enabled === false) return null;
  const primaryPath = String(workspacePath || gitRootPath || '').trim();
  const startPath = String(gitRootPath || workspacePath || '').trim();
  if (!startPath) return null;

  const recorded = String(recordedBranch || '').trim();
  const wtId = String(worktreeId || '').trim();
  const effectiveTtl = Number.isFinite(ttlMs) && ttlMs >= 0 ? ttlMs : DEFAULT_GIT_CACHE_TTL_MS;
  const ts = Number.isFinite(now) ? now : Date.now();
  const cacheKey = `${normalizePathKey(primaryPath)}|${normalizePathKey(startPath)}|${recorded}|${wtId}`;

  if (!force && effectiveTtl > 0) {
    const cached = worktreeCache.get(cacheKey);
    if (cached && ts - cached.atMs < effectiveTtl) {
      worktreeCache.delete(cacheKey);
      worktreeCache.set(cacheKey, cached);
      return cached.value ? { ...cached.value } : null;
    }
  }

  const storeCache = value => {
    if (effectiveTtl > 0) {
      worktreeCache.delete(cacheKey);
      if (worktreeCache.size >= GIT_CACHE_LIMIT) {
        worktreeCache.delete(worktreeCache.keys().next().value);
      }
      worktreeCache.set(cacheKey, { atMs: ts, value });
    }
    return value ? { ...value } : null;
  };

  if (!(await pathExists(startPath))) {
    if (!recorded && !wtId) return storeCache(null);
    const isWt = Boolean(wtId || isAntigravityWorktreePath(primaryPath || startPath));
    const folderName = inferWorktreeName(primaryPath || startPath);
    return storeCache({
      available: false,
      missing: true,
      isWorktree: isWt,
      worktreeName: isWt ? folderName : '',
      repoName: folderName,
      folderName,
      branch: recorded,
      recordedBranch: recorded,
      detached: false,
      headSha: '',
      operation: '',
      path: primaryPath || startPath,
      gitRootPath: ''
    });
  }

  const found = await findNearestGitEntry(startPath);
  if (!found) {
    if (!recorded) return storeCache(null);
    const folderName = inferWorktreeName(primaryPath || startPath);
    return storeCache({
      available: false,
      missing: false,
      isWorktree: Boolean(wtId),
      worktreeName: wtId ? folderName : '',
      repoName: folderName,
      folderName,
      branch: recorded,
      recordedBranch: recorded,
      detached: false,
      headSha: '',
      operation: '',
      path: primaryPath || startPath,
      gitRootPath: ''
    });
  }

  let gitDir = found.dotGit;
  let isWorktree = false;
  let repoName = basename(found.gitRootPath);

  if (found.isFile) {
    const rawDotGit = await readBoundedText(found.dotGit, 2048);
    const match = rawDotGit.match(/^gitdir:\s*(.+)$/im);
    if (!match) {
      if (!recorded) return storeCache(null);
      const folderName = inferWorktreeName(primaryPath || found.gitRootPath);
      return storeCache({
        available: false,
        missing: false,
        isWorktree: Boolean(wtId),
        worktreeName: wtId ? folderName : '',
        repoName,
        folderName,
        branch: recorded,
        recordedBranch: recorded,
        detached: false,
        headSha: '',
        operation: '',
        path: primaryPath || found.gitRootPath,
        gitRootPath: found.gitRootPath
      });
    }
    gitDir = resolve(dirname(found.dotGit), match[1].trim());
    const normalizedGitDir = normalizeSlash(gitDir);
    const isSubmodule = /\/\.git\/modules(?:\/|$)/i.test(normalizedGitDir);
    const isWorktreeDir = /\/\.git\/worktrees\/([^/]+)\/?$/i.test(normalizedGitDir);
    const hasCommondir = await pathExists(join(gitDir, 'commondir'));
    isWorktree = !isSubmodule && (isWorktreeDir || hasCommondir || Boolean(wtId));
    if (isWorktree && hasCommondir) {
      const commonRel = (await readBoundedText(join(gitDir, 'commondir'), 1024)).split(/\r?\n/)[0]?.trim() || '';
      if (commonRel) {
        const commonDir = resolve(gitDir, commonRel);
        const commonParent = basename(commonDir) === '.git' ? dirname(commonDir) : commonDir;
        const inferredRepo = basename(commonParent);
        if (inferredRepo) repoName = inferredRepo;
      }
    }
  } else if (wtId) {
    isWorktree = true;
  }

  const [rawHead, operation] = await Promise.all([
    readBoundedText(join(gitDir, 'HEAD'), 1024),
    detectOperation(gitDir)
  ]);
  const headState = parseHeadContent(rawHead);
  const folderName = inferWorktreeName(primaryPath || found.gitRootPath);
  const worktreeName = isWorktree ? (inferWorktreeName(found.gitRootPath) || folderName || basename(gitDir)) : '';

  return storeCache({
    available: Boolean(headState.branch || headState.headSha),
    missing: false,
    isWorktree,
    worktreeName,
    repoName,
    folderName,
    branch: headState.branch,
    recordedBranch: recorded,
    detached: headState.detached,
    headSha: headState.headSha,
    operation,
    path: primaryPath || found.gitRootPath,
    gitRootPath: found.gitRootPath
  });
}

export async function enrichWorkspaceGit(workspace, {
  enabled = true,
  force = false,
  ttlMs = DEFAULT_GIT_CACHE_TTL_MS,
  now = Date.now()
} = {}) {
  if (enabled === false || !workspace || typeof workspace !== 'object') return workspace;
  const list = Array.isArray(workspace.workspaces) && workspace.workspaces.length
    ? workspace.workspaces
    : (workspace.path || workspace.gitRootPath ? [workspace] : []);
  if (!list.length) return workspace;

  const worktreeId = String(workspace.worktreeId || '').trim();
  const folders = [];
  let primary = null;

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (!item || typeof item !== 'object') continue;
    const itemPath = String(item.path || '').trim();
    const gitRootPath = String(item.gitRootPath || '').trim();
    const recordedBranch = String(item.recordedBranch || '').trim();
    const git = await inspectWorkspaceGit(itemPath, {
      enabled: true,
      gitRootPath,
      recordedBranch,
      worktreeId: folders.length === 0 ? worktreeId : '',
      force,
      ttlMs,
      now
    });
    if (git) {
      if (!primary) primary = git;
      folders.push({
        name: item.name || git.folderName || git.repoName || '',
        path: itemPath || git.path,
        git
      });
    }
  }

  const gitSig = folders.map(f => `${f.name}:${gitContextSignature(f.git)}`).join('|');
  return {
    ...workspace,
    git: primary,
    folders,
    gitSig
  };
}
