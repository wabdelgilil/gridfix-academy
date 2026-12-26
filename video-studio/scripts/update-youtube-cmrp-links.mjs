import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(STUDIO_ROOT, 'out');
const CLIENT_PATH = path.join(OUT_DIR, 'youtube_oauth_client.json');
const TOKEN_PATH = path.join(OUT_DIR, 'youtube_oauth_token.json');

const APPLY = process.argv.includes('--apply');
const REDIRECT_PORT = 42891;
const REDIRECT_URI = `http://127.0.0.1:${REDIRECT_PORT}/oauth2callback`;
const SCOPE = 'https://www.googleapis.com/auth/youtube.force-ssl';

function openBrowser(url) {
  const cmd = process.platform === 'win32' ? `start "" "${url}"` : `xdg-open "${url}"`;
  exec(cmd);
}

async function getAccessToken() {
  const raw = JSON.parse(fs.readFileSync(CLIENT_PATH, 'utf-8'));
  const cfg = raw.installed || raw.web;
  if (!cfg) throw new Error('Invalid OAuth client JSON format');

  if (fs.existsSync(TOKEN_PATH)) {
    const saved = JSON.parse(fs.readFileSync(TOKEN_PATH, 'utf-8'));
    if (saved.refresh_token) {
      const res = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: cfg.client_id,
          client_secret: cfg.client_secret,
          refresh_token: saved.refresh_token,
          grant_type: 'refresh_token',
        }),
      });
      if (res.ok) {
        const refreshed = await res.json();
        return refreshed.access_token;
      }
    }
  }

  const authUrl =
    `https://accounts.google.com/o/oauth2/v2/auth?` +
    new URLSearchParams({
      client_id: cfg.client_id,
      redirect_uri: REDIRECT_URI,
      response_type: 'code',
      scope: SCOPE,
      access_type: 'offline',
      prompt: 'consent',
    }).toString();

  const code = await new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const u = new URL(req.url, `http://127.0.0.1:${REDIRECT_PORT}`);
      if (u.pathname !== '/oauth2callback') return;
      const err = u.searchParams.get('error');
      const authCode = u.searchParams.get('code');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h2>تم تسجيل الدخول بنجاح! يمكنك إغلاق هذه الصفحة والعودة للبرنامج.</h2>');
      server.close();
      if (err) reject(new Error(`OAuth error: ${err}`));
      else resolve(authCode);
    });
    server.listen(REDIRECT_PORT, '127.0.0.1', () => {
      console.log('\n[oauth] Opening Google Sign-In in your browser...');
      console.log(`If it does not open automatically, visit:\n${authUrl}\n`);
      openBrowser(authUrl);
    });
  });

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: cfg.client_id,
      client_secret: cfg.client_secret,
      redirect_uri: REDIRECT_URI,
      grant_type: 'authorization_code',
    }),
  });
  if (!tokenRes.ok) throw new Error(`Token exchange failed: ${await tokenRes.text()}`);
  const tokens = await tokenRes.json();
  fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2));
  return tokens.access_token;
}

async function ytFetch(endpoint, token, options = {}) {
  const res = await fetch(`https://www.googleapis.com/youtube/v3/${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`YouTube API ${res.status}: ${await res.text()}`);
  return res.json();
}

function fixDescriptionLinks(desc) {
  return desc
    .replace(/https?:\/\/(?<!academy\.)gridfix\.net/gi, 'https://academy.gridfix.net')
    .replace(/(?<![a-zA-Z0-9.])gridfix\.net/gi, 'academy.gridfix.net')
    .replace(/\/(cmrp|pmp|cfm)\/(?!lessons\/)(lesson-\1-)/gi, '/$1/lessons/$2');
}

async function main() {
  const token = await getAccessToken();

  const chData = await ytFetch('channels?part=contentDetails,snippet&mine=true', token);
  const channel = chData.items?.[0];
  if (!channel) throw new Error('No YouTube channel found for this account');
  console.log(`[channel] Connected to: ${channel.snippet.title}`);

  const uploadsId = channel.contentDetails.relatedPlaylists.uploads;
  const videoIds = [];
  let pageToken = '';
  do {
    const q = new URLSearchParams({ part: 'contentDetails', playlistId: uploadsId, maxResults: '50', ...(pageToken ? { pageToken } : {}) });
    const pl = await ytFetch(`playlistItems?${q}`, token);
    for (const item of pl.items || []) videoIds.push(item.contentDetails.videoId);
    pageToken = pl.nextPageToken || '';
  } while (pageToken);

  console.log(`[scan] Found ${videoIds.length} total videos. Checking descriptions...`);
  let needUpdate = 0;
  let updated = 0;

  for (let i = 0; i < videoIds.length; i += 50) {
    const batch = videoIds.slice(i, i + 50);
    const vData = await ytFetch(`videos?part=snippet&id=${batch.join(',')}`, token);
    for (const v of vData.items || []) {
      const oldDesc = v.snippet.description || '';
      const newDesc = fixDescriptionLinks(oldDesc);
      if (newDesc !== oldDesc) {
        needUpdate++;
        console.log(`  [MATCH] ${v.id} | ${v.snippet.title}`);
        if (APPLY) {
          const body = {
            id: v.id,
            snippet: {
              ...v.snippet,
              description: newDesc,
            },
          };
          await ytFetch('videos?part=snippet', token, { method: 'PUT', body: JSON.stringify(body) });
          updated++;
          console.log(`    -> UPDATED ✓`);
        }
      }
    }
  }

  console.log(`\nSummary: ${needUpdate} videos matched. ${APPLY ? `${updated} updated on YouTube.` : 'Run with --apply to push changes.'}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
