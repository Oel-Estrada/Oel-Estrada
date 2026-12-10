/**
 * Prints the Spanish CV to public/cv/oel-estrada-cv-es.pdf, and copies it
 * to public/cv.pdf: the address the previous site linked, which may still
 * be in applications and profiles.
 *
 *   pnpm cv
 *
 * Builds the site with CV_TEMPLATE=1 into .cv-build, serves it on a local
 * port so the self-hosted fonts load, and prints /cv/es/ with headless
 * Chrome. Set CHROME_PATH if Chrome is not in a standard place.
 */
import { execFile, execFileSync } from 'node:child_process';
import {
    copyFileSync,
    existsSync,
    mkdirSync,
    readFileSync,
    statSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '../..');
const outDir = join(root, '.cv-build');
const target = join(root, 'public/cv/oel-estrada-cv-es.pdf');
const legacy = join(root, 'public/cv.pdf');

const CANDIDATES = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
].filter(Boolean);

const chrome = CANDIDATES.find((path) => existsSync(path));
if (!chrome) {
    console.error('Chrome not found; set CHROME_PATH.');
    process.exit(1);
}

execFileSync('pnpm', ['exec', 'astro', 'build', '--outDir', outDir], {
    cwd: root,
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, CV_TEMPLATE: '1' },
});

const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.woff2': 'font/woff2',
    '.svg': 'image/svg+xml',
};

const server = createServer((req, res) => {
    const path = decodeURIComponent(
        new URL(req.url ?? '/', 'http://x').pathname,
    );
    let file = join(outDir, path);
    if (!file.startsWith(outDir)) {
        res.writeHead(403).end();
        return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) {
        file = join(file, 'index.html');
    }
    if (!existsSync(file)) {
        res.writeHead(404).end();
        return;
    }
    res.writeHead(200, {
        'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    });
    res.end(readFileSync(file));
});

server.listen(0, '127.0.0.1', () => {
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;
    mkdirSync(join(root, 'public/cv'), { recursive: true });

    // Async on purpose: a synchronous call would block this process, and
    // with it the server Chrome is loading the page from.
    execFile(
        chrome,
        [
            '--headless=new',
            '--disable-gpu',
            '--no-pdf-header-footer',
            '--virtual-time-budget=5000',
            `--user-data-dir=${join(tmpdir(), 'cv-chrome-profile')}`,
            `--print-to-pdf=${target}`,
            `http://127.0.0.1:${port}/cv/es/`,
        ],
        { timeout: 120_000 },
        (error) => {
            server.close();
            if (error) {
                console.error(error.message);
                process.exit(1);
            }
            copyFileSync(target, legacy);
            console.log(`CV written to ${target} and ${legacy}`);
        },
    );
});
