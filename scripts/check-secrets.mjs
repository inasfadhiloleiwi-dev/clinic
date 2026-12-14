/**
 * Fails the build if a Google API key (or .env secrets) appear in tracked source files.
 */
import { execSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))

const SKIP_DIRS = new Set([
  'node_modules',
  'dist',
  'dev-dist',
  '.git',
  'src-tauri',
  'target',
])

const SKIP_FILES = new Set([
  'package-lock.json',
  'SECURITY-FIREBASE.md',
  'scripts/check-secrets.mjs',
])

// Built from fragments so this checker does not contain leak patterns in source text.
const PRIVATE_KEY_MARKER = ['-----BEGIN', 'PRIVATE', 'KEY-----'].join(' ')

const PATTERNS = [
  { name: 'Google API key', regex: /AIza[0-9A-Za-z_-]{20,}/g },
  { name: 'Firebase private key block', regex: new RegExp(PRIVATE_KEY_MARKER, 'g') },
  { name: 'VITE_ secret assignment in source', regex: /VITE_(?:FIREBASE_|APP_)\w+\s*=\s*['"][^'"]+['"]/g },
]

function listFiles(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const rel = relative(ROOT, full).replace(/\\/g, '/')
    if (SKIP_DIRS.has(entry)) continue
    const st = statSync(full)
    if (st.isDirectory()) {
      listFiles(full, out)
    } else if (!SKIP_FILES.has(entry)) {
      out.push(rel)
    }
  }
  return out
}

function getTrackedFiles() {
  try {
    const out = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' })
    return out.split('\n').map((l) => l.trim()).filter(Boolean)
  } catch {
    return listFiles(ROOT)
  }
}

// Firebase Web config and the website-restricted Picker browser key are public by design.
const PUBLIC_CONFIG_FILES = new Set(['src/firebase.ts', 'src/config.ts'])

const filesToScan = getTrackedFiles().filter(
  (f) =>
    !f.startsWith('.env') &&
    f !== '.env' &&
    !PUBLIC_CONFIG_FILES.has(f) &&
    !f.endsWith('.png') &&
    !f.endsWith('.jpg') &&
    !f.endsWith('.ico') &&
    !f.endsWith('.woff') &&
    !f.endsWith('.woff2'),
)

const hits = []

for (const file of filesToScan) {
  const full = join(ROOT, file)
  let text
  try {
    text = readFileSync(full, 'utf8')
  } catch {
    continue
  }
  for (const { name, regex } of PATTERNS) {
    regex.lastIndex = 0
    if (regex.test(text)) {
      hits.push({ file, name })
    }
  }
}

if (hits.length) {
  console.error('\n❌ Possible secrets found in repository files:\n')
  for (const { file, name } of hits) {
    console.error(`  - ${file} (${name})`)
  }
  console.error('\nMove secrets to .env only (never commit .env).\n')
  process.exit(1)
}

console.log('✓ No hardcoded secrets detected in tracked files.')
