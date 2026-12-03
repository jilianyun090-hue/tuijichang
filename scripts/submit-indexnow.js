import https from 'node:https';
import { execSync } from 'node:child_process';

const HOST = 'tuijichang.org';
const BASE_URL = `https://${HOST}`;
const KEY = '05709fa9015c42abb8ed05abca174cdd';
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`;
const INDEXNOW_ENDPOINT = 'api.indexnow.org';
const MAX_URLS_PER_RUN = 20;
const REQUEST_DELAY_MS = 600;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const explicitUrls = args.filter((arg) => !arg.startsWith('--'));

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeUrl(input) {
  try {
    const url = input.startsWith('http')
      ? new URL(input)
      : new URL(input.startsWith('/') ? input : `/${input}`, BASE_URL);
    if (url.hostname !== HOST) return null;
    if (url.pathname.startsWith('/go/')) return null;
    if (!url.pathname.endsWith('/')) url.pathname += '/';
    url.search = '';
    url.hash = '';
    return url.href;
  } catch {
    return null;
  }
}

function filePathToUrl(filePath) {
  const normalized = filePath.replace(/\\/g, '/').trim();

  if (normalized.startsWith('src/content/blog/') && normalized.endsWith('.md')) {
    const slug = normalized.slice('src/content/blog/'.length, -3);
    return normalizeUrl(`/blog/${slug}/`);
  }
  if (normalized.startsWith('src/content/brands/') && normalized.endsWith('.md')) {
    const slug = normalized.slice('src/content/brands/'.length, -3);
    return normalizeUrl(`/brands/${slug}/`);
  }
  if (normalized.startsWith('src/content/topics/') && normalized.endsWith('.md')) {
    const slug = normalized.slice('src/content/topics/'.length, -3);
    return normalizeUrl(`/topics/${slug}/`);
  }
  if (normalized === 'src/pages/index.astro') return `${BASE_URL}/`;
  if (normalized === 'src/pages/about.astro') return `${BASE_URL}/about/`;
  if (normalized.startsWith('src/pages/') && normalized.endsWith('/index.astro')) {
    const route = normalized.slice('src/pages/'.length, -'/index.astro'.length);
    if (!route.includes('[')) return normalizeUrl(`/${route}/`);
  }
  return null;
}

function detectChangedUrlsFromGit() {
  const candidates = new Set();
  const commands = [
    'git diff --name-only HEAD',
    'git ls-files --others --exclude-standard',
  ];

  for (const cmd of commands) {
    try {
      const output = execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      for (const line of output.split(/\r?\n/)) {
        const url = filePathToUrl(line);
        if (url) candidates.add(url);
      }
    } catch {
      // Ignore git errors if not in a git repo
    }
  }

  // Fallback to last commit diff when working tree is clean (e.g. post-commit CI deploy)
  if (candidates.size === 0) {
    try {
      const output = execSync('git diff --name-only HEAD~1 HEAD', {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      for (const line of output.split(/\r?\n/)) {
        const url = filePathToUrl(line);
        if (url) candidates.add(url);
      }
    } catch {
      // Ignore if repository has only 1 commit
    }
  }

  return [...candidates];
}

function submitSingleUrl(targetUrl) {
  return new Promise((resolve) => {
    const query = new URLSearchParams({
      url: targetUrl,
      key: KEY,
      keyLocation: KEY_LOCATION,
    });

    const req = https.get(
      {
        hostname: INDEXNOW_ENDPOINT,
        port: 443,
        path: `/indexnow?${query.toString()}`,
        headers: {
          'User-Agent': 'tuijichang-indexnow-stream/2.0',
        },
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          resolve({ url: targetUrl, status: res.statusCode ?? 0, body: body.trim() });
        });
      },
    );

    req.on('error', (err) => {
      resolve({ url: targetUrl, status: 0, body: err.message });
    });

    req.setTimeout(10000, () => {
      req.destroy(new Error('Request timeout'));
    });
  });
}

async function run() {
  const rawUrls = explicitUrls.length > 0
    ? explicitUrls.map(normalizeUrl).filter(Boolean)
    : detectChangedUrlsFromGit();

  const urlList = [...new Set(rawUrls)];

  if (urlList.length === 0) {
    console.log('ℹ️ [IndexNow] 未检测到新增或更新的页面 URL，已跳过提交（全站收录请交给 sitemap.xml）。');
    return;
  }

  if (urlList.length > MAX_URLS_PER_RUN) {
    console.log(
      `⚠️ [IndexNow] 检测到 ${urlList.length} 个变更页面，超过单次流式提交上限 (${MAX_URLS_PER_RUN})。` +
      '为避免触发 Bing「IndexNow 批处理模式」警告，本次仅提交前 20 条，其余请通过 sitemap.xml 让搜索引擎自然发现。',
    );
  }

  const queue = urlList.slice(0, MAX_URLS_PER_RUN);
  console.log(`🚀 [IndexNow] 流式逐条模式（非批处理）准备提交 ${queue.length} 个变更 URL 到 ${INDEXNOW_ENDPOINT}...`);

  for (let i = 0; i < queue.length; i += 1) {
    const url = queue[i];
    if (dryRun) {
      console.log(`🧪 [IndexNow DRY-RUN] (${i + 1}/${queue.length}) GET /indexnow?url=${url}`);
      continue;
    }

    const result = await submitSingleUrl(url);
    if (result.status === 200 || result.status === 202) {
      console.log(`✅ [IndexNow] (${i + 1}/${queue.length}) ${result.url} -> HTTP ${result.status}`);
    } else {
      console.log(`⚠️ [IndexNow] (${i + 1}/${queue.length}) ${result.url} -> HTTP ${result.status} ${result.body}`);
    }

    if (i < queue.length - 1) {
      await sleep(REQUEST_DELAY_MS);
    }
  }
}

run();
