#!/usr/bin/env node
/**
 * Self-hosted pixel-aligned README SVG badge generator for Parad0x-Labs/Parad0x-Labs & Parad0x-Labs/vool.
 * Zero external dependencies (runs identically on macOS & GitHub Actions ubuntu-latest).
 *
 * Uses Shields.io-grade `transform="scale(.1)" font-size="100" textLength="..."` + pure geometric SVG
 * star `<path>` (never Unicode ★ inside <text>) so badges align to 0.0px baseline perfection across
 * Chrome, Safari, Firefox, iOS, and Android with zero shields.io 520/524 failures.
 *
 * Usage:
 *   node sync_vool_badges.mjs --vool-dir <dir> --org-dir <dir> [--version 1.1.0] [--downloads N] [--stars N] [--verify-readmes] [--allow-decrease]
 *   node sync_vool_badges.mjs <vool_repo_dir> [--version 1.1.0] [--downloads N] [--stars N]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const hasFlag = (k) => args.includes(k);
const opt = (k) => {
  const i = args.indexOf(k);
  return i > -1 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : null;
};

const positionalDir = args[0] && !args[0].startsWith('--') ? path.resolve(args[0]) : null;
const voolDir = opt('--vool-dir') ? path.resolve(opt('--vool-dir')) : positionalDir;
const orgDir = opt('--org-dir') ? path.resolve(opt('--org-dir')) : null;
const prevDir = opt('--prev-dir') ? path.resolve(opt('--prev-dir')) : null;
const outDir = opt('--out-dir') ? path.resolve(opt('--out-dir')) : null;
const verifyReadmes = hasFlag('--verify-readmes');
const allowDecrease = hasFlag('--allow-decrease');

const LIVE_BADGE_BASE = 'https://raw.githubusercontent.com/Parad0x-Labs/Parad0x-Labs/badges/assets/badges/';

function getAuthHeaders() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
  return {
    token,
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'parad0x-labs-badge-sync',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  };
}

async function fetchLiveCounts() {
  const { token, headers } = getAuthHeaders();

  let stars = opt('--stars') != null ? Number(opt('--stars')) : null;
  let downloads = opt('--downloads') != null ? Number(opt('--downloads')) : null;
  let latestTagVersion = opt('--version');
  let releaseCount = null;

  if (stars == null || downloads == null || !latestTagVersion) {
    if (token) {
      const repoRes = await fetch('https://api.github.com/repos/Parad0x-Labs/vool', { headers });
      if (!repoRes.ok) throw new Error(`GitHub repo API HTTP ${repoRes.status}`);
      const repoJson = await repoRes.json();
      if (stars == null) stars = Number(repoJson.stargazers_count || 0);

      let page = 1;
      let dlSum = 0;
      let relTotal = 0;
      let topTag = null;
      while (page <= 10) {
        const relRes = await fetch(`https://api.github.com/repos/Parad0x-Labs/vool/releases?per_page=100&page=${page}`, { headers });
        if (!relRes.ok) throw new Error(`GitHub releases API HTTP ${relRes.status}`);
        const rels = await relRes.json();
        if (!Array.isArray(rels) || rels.length === 0) break;
        relTotal += rels.length;
        for (const r of rels) {
          if (!r.draft && !r.prerelease && !topTag && r.tag_name) topTag = String(r.tag_name).replace(/^v/i, '');
          for (const a of r.assets || []) dlSum += Number(a.download_count || 0);
        }
        if (rels.length < 100) break;
        page += 1;
      }
      releaseCount = relTotal;
      if (downloads == null) downloads = dlSum;
      if (!latestTagVersion && topTag) latestTagVersion = topTag;
    } else {
      if (stars == null) {
        const s = execFileSync('gh', ['api', 'repos/Parad0x-Labs/vool', '--jq', '.stargazers_count'], { encoding: 'utf8' }).trim();
        stars = Number(s || 0);
      }
      if (downloads == null) {
        const d = execFileSync('gh', ['api', '--paginate', 'repos/Parad0x-Labs/vool/releases', '--jq', '.[].assets[].download_count'], { encoding: 'utf8' });
        downloads = d.split(/\s+/).filter(Boolean).reduce((acc, n) => acc + Number(n), 0);
      }
      if (!latestTagVersion && voolDir && fs.existsSync(path.join(voolDir, 'package.json'))) {
        latestTagVersion = JSON.parse(fs.readFileSync(path.join(voolDir, 'package.json'), 'utf8')).version;
      }
      if (!latestTagVersion) {
        const t = execFileSync('gh', ['api', 'repos/Parad0x-Labs/vool/releases/latest', '--jq', '.tag_name'], { encoding: 'utf8' }).trim();
        latestTagVersion = t.replace(/^v/i, '');
      }
    }
  }

  const version = String(latestTagVersion || '').replace(/^v/i, '').trim();
  const dlNum = Number(downloads);
  const starNum = Number(stars);

  if (!/^\d+\.\d+\.\d+/.test(version)) {
    throw new Error(`Invalid release version resolved from GitHub API: "${version}"`);
  }
  if (!Number.isFinite(dlNum) || dlNum <= 0) {
    throw new Error(`Sanity check failed: resolved downloads=${dlNum} (expected > 0)`);
  }
  if (!Number.isFinite(starNum) || starNum < 0) {
    throw new Error(`Sanity check failed: resolved stars=${starNum} (expected >= 0)`);
  }

  return {
    version,
    downloads: dlNum,
    stars: starNum,
    releaseCount,
  };
}

function readPreviousDownloadCount(badgePath) {
  if (!fs.existsSync(badgePath)) return null;
  const svg = fs.readFileSync(badgePath, 'utf8');
  const m = svg.match(/<title>DOWNLOADS:\s*([0-9,]+)<\/title>/i);
  if (!m) return null;
  const n = Number(m[1].replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
}

async function fetchVoolMainReadme() {
  const { token, headers } = getAuthHeaders();
  if (token) {
    const res = await fetch('https://api.github.com/repos/Parad0x-Labs/vool/contents/README.md?ref=main', { headers });
    if (!res.ok) throw new Error(`Failed to fetch Parad0x-Labs/vool README.md (HTTP ${res.status})`);
    const json = await res.json();
    return Buffer.from(String(json.content || ''), 'base64').toString('utf8');
  }
  const b64 = execFileSync('gh', ['api', 'repos/Parad0x-Labs/vool/contents/README.md?ref=main', '--jq', '.content'], { encoding: 'utf8' });
  return Buffer.from(b64.replace(/\s+/g, ''), 'base64').toString('utf8');
}

async function verifyLiveReadmeWiring() {
  const errors = [];

  if (orgDir) {
    const orgReadmePath = path.join(orgDir, 'README.md');
    if (!fs.existsSync(orgReadmePath)) {
      errors.push(`Missing org README.md at ${orgReadmePath}`);
    } else {
      const orgReadme = fs.readFileSync(orgReadmePath, 'utf8');
      for (const f of ['badge-org-release.svg', 'badge-org-stars.svg', 'badge-downloads.svg']) {
        if (!orgReadme.includes(`${LIVE_BADGE_BASE}${f}`)) {
          errors.push(`Parad0x-Labs/Parad0x-Labs README.md is NOT pointing to live ${LIVE_BADGE_BASE}${f}`);
        }
        if (orgReadme.includes(`src="assets/badges/${f}"`)) {
          errors.push(`Parad0x-Labs/Parad0x-Labs README.md still references stale local assets/badges/${f}`);
        }
      }
      if (/img\.shields\.io\/github\//i.test(orgReadme)) {
        errors.push('Parad0x-Labs/Parad0x-Labs README.md contains broken img.shields.io/github/* URL');
      }
    }
  }

  const voolReadme = await fetchVoolMainReadme();
  for (const f of ['badge-release.svg', 'badge-stars.svg', 'badge-downloads.svg']) {
    if (!voolReadme.includes(`${LIVE_BADGE_BASE}${f}`)) {
      errors.push(`Parad0x-Labs/vool README.md is NOT pointing to live ${LIVE_BADGE_BASE}${f}`);
    }
    if (voolReadme.includes(`docs/assets/${f}`)) {
      errors.push(`Parad0x-Labs/vool README.md still references stale local docs/assets/${f}`);
    }
  }
  if (/img\.shields\.io\/github\//i.test(voolReadme)) {
    errors.push('Parad0x-Labs/vool README.md contains broken img.shields.io/github/* URL');
  }

  if (errors.length > 0) {
    throw new Error(`README live-badge wiring audit FAILED:\n- ${errors.join('\n- ')}`);
  }
  return true;
}

// Calibrated uppercase Verdana 10px advance widths (+ tracking) so textLength matches natural glyphs cleanly
const VERDANA_10_UPPER_W = {
  ' ': 3.6, '.': 3.7, ',': 3.7, '·': 4.4, '-': 4.6, '–': 5.8, '~': 7.6, '+': 7.8, '&': 7.4,
  '%': 10.4, '@': 10.0, '_': 6.4, '/': 4.6, ':': 4.2,
  '0': 6.5, '1': 6.5, '2': 6.5, '3': 6.5, '4': 6.5, '5': 6.5, '6': 6.5, '7': 6.5, '8': 6.5, '9': 6.5,
  A: 7.0, B: 7.0, C: 7.1, D: 7.8, E: 6.5, F: 5.9, G: 7.9, H: 7.6, I: 4.3, J: 4.7, K: 7.1, L: 5.7, M: 8.6,
  N: 7.6, O: 8.0, P: 6.2, Q: 8.0, R: 7.1, S: 7.0, T: 6.3, U: 7.5, V: 7.0, W: 10.0, X: 7.0, Y: 6.3, Z: 7.0,
};

function measureTextPx(str, { fontPx = 10, trackingPx = 0.85, bold = false } = {}) {
  const s = String(str);
  const scale = fontPx / 10;
  const boldMul = bold ? 1.045 : 1.0;
  let total = 0;
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    const base = VERDANA_10_UPPER_W[ch] ?? 7.0;
    total += base * scale * boldMul;
    if (i < s.length - 1) total += trackingPx;
  }
  return Math.max(4, Math.round(total * 10) / 10);
}

const escXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/**
 * Renders a crisp, uniform, rounded-4px Shields-style SVG badge.
 * - `height`: 28 (Hero row) or 22 (Compact spec row)
 * - `starIcon`: renders a pure vector 5-point star `<path>` inside the left label (never baseline-shifting Unicode ★)
 */
export function renderBadgeSvg({
  label,
  value,
  color = '#ea580c',
  labelColor = '#1c1917',
  valueTextColor = '#ffffff',
  height = 28,
  starIcon = false,
}) {
  const isHero = height >= 26;
  const fontPx = isHero ? 10 : 9.2;
  const trackingPx = isHero ? 0.85 : 0.65;
  const padX = isHero ? 12 : 10;
  const iconW = starIcon ? (isHero ? 14 : 12) : 0;

  const L = String(label).toUpperCase();
  const V = String(value).toUpperCase();

  const lTextW = measureTextPx(L, { fontPx, trackingPx, bold: false });
  const vTextW = measureTextPx(V, { fontPx, trackingPx, bold: true });

  const lw = Math.round(Math.max(isHero ? 26 : 22, lTextW + padX * 2 + iconW));
  const vw = Math.round(Math.max(isHero ? 34 : 28, vTextW + padX * 2));
  const w = lw + vw;

  // Baseline centered optically for cap-height (~0.73 * fontPx)
  const textY10 = Math.round((height / 2 + fontPx * 0.36) * 10);
  const font10 = Math.round(fontPx * 10);
  const lCenterX10 = Math.round(((iconW ? padX + iconW + lTextW / 2 : lw / 2)) * 10);
  const vCenterX10 = Math.round((lw + vw / 2) * 10);
  const lLen10 = Math.round(lTextW * 10);
  const vLen10 = Math.round(vTextW * 10);

  const starCy = height / 2;
  const starCx = padX + 4.5;
  // Clean 10x10 5-point star centered at (0,0) scaled to ~10.5px
  const starSvg = starIcon
    ? `<polygon points="0,-5.2 1.53,-1.68 5.35,-1.25 2.48,1.32 3.31,5.05 0,3.12 -3.31,5.05 -2.48,1.32 -5.35,-1.25 -1.53,-1.68" transform="translate(${starCx.toFixed(1)},${starCy.toFixed(1)})" fill="#fbbf24"/>`
    : '';

  const aria = `${starIcon && !L.startsWith('STAR') ? 'STAR ' : ''}${L}: ${V}`;
  const clipId = `r${height}_${w}`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${height}" viewBox="0 0 ${w} ${height}" role="img" aria-label="${escXml(aria)}">`,
    `<title>${escXml(aria)}</title>`,
    `<clipPath id="${clipId}"><rect width="${w}" height="${height}" rx="4"/></clipPath>`,
    `<g clip-path="url(#${clipId})">`,
    `<rect width="${lw}" height="${height}" fill="${labelColor}"/>`,
    `<rect x="${lw}" width="${vw}" height="${height}" fill="${color}"/>`,
    `</g>`,
    `<rect x="0.5" y="0.5" width="${w - 1}" height="${height - 1}" rx="3.5" fill="none" stroke="#78716c" stroke-opacity="0.32"/>`,
    starSvg,
    `<g text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" text-rendering="geometricPrecision" font-size="${font10}">`,
    `<text transform="scale(.1)" x="${lCenterX10}" y="${textY10}" textLength="${lLen10}" lengthAdjust="spacing" fill="#f5f5f4">${escXml(L)}</text>`,
    `<text transform="scale(.1)" x="${vCenterX10}" y="${textY10}" textLength="${vLen10}" lengthAdjust="spacing" font-weight="bold" fill="${valueTextColor}">${escXml(V)}</text>`,
    `</g>`,
    `</svg>\n`,
  ].join('');
}

function writeBadgesToDir(outDir, badgeMap) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const [fname, svg] of Object.entries(badgeMap)) {
    fs.writeFileSync(path.join(outDir, fname), svg, 'utf8');
  }
}

const main = async () => {
  const { version, downloads, stars, releaseCount } = await fetchLiveCounts();

  const prevBaseDir = prevDir || orgDir;
  const prevOrgDownloads = prevBaseDir
    ? readPreviousDownloadCount(path.join(prevBaseDir, 'assets/badges/badge-downloads.svg'))
    : null;
  if (prevOrgDownloads != null && downloads < prevOrgDownloads && !allowDecrease) {
    throw new Error(
      `Monotonic guard tripped: live downloads (${downloads}) < previous committed count (${prevOrgDownloads}). Pass --allow-decrease only if releases were intentionally deleted.`,
    );
  }

  const dlStr = Number(downloads).toLocaleString('en-US');
  const starStr = Number(stars).toLocaleString('en-US');

  // Shared dynamic live badges
  const dynamicBadges = {
    'badge-release.svg': renderBadgeSvg({
      label: 'Download macOS · Windows · Linux',
      value: `v${version}`,
      color: '#ea580c',
      valueTextColor: '#ffffff',
      height: 28,
    }),
    'badge-org-release.svg': renderBadgeSvg({
      label: 'VOOL Goblin',
      value: `v${version}`,
      color: '#ea580c',
      valueTextColor: '#ffffff',
      height: 28,
    }),
    'badge-stars.svg': renderBadgeSvg({
      label: 'Star on GitHub',
      value: starStr,
      color: '#fbbf24',
      valueTextColor: '#1c1917',
      height: 28,
      starIcon: true,
    }),
    'badge-org-stars.svg': renderBadgeSvg({
      label: 'Star VOOL',
      value: starStr,
      color: '#fbbf24',
      valueTextColor: '#1c1917',
      height: 28,
      starIcon: true,
    }),
    'badge-downloads.svg': renderBadgeSvg({
      label: 'Downloads',
      value: dlStr,
      color: '#ea580c',
      valueTextColor: '#ffffff',
      height: 28,
    }),
  };

  // Static architecture & community badges for Parad0x-Labs/vool (zero shields.io dependency)
  const voolStaticBadges = {
    'badge-zero-deps.svg': renderBadgeSvg({
      label: '0 npm deps',
      value: '~115 MiB RAM',
      color: '#eee8d5',
      valueTextColor: '#1c1917',
      height: 22,
    }),
    'badge-kv-cache.svg': renderBadgeSvg({
      label: 'KV Cache',
      value: '83.4%–97.2% Hit',
      color: '#eee8d5',
      valueTextColor: '#1c1917',
      height: 22,
    }),
    'badge-pqtls.svg': renderBadgeSvg({
      label: 'PQ-TLS',
      value: 'X25519MLKEM768 + SHA3-512',
      color: '#16a34a',
      valueTextColor: '#ffffff',
      height: 22,
    }),
    'badge-ci.svg': renderBadgeSvg({
      label: 'CI',
      value: 'macOS · Windows · Linux',
      color: '#16a34a',
      valueTextColor: '#ffffff',
      height: 22,
    }),
    'badge-security.svg': renderBadgeSvg({
      label: 'Security',
      value: 'Seatbelt + Gitleaks + CSP',
      color: '#16a34a',
      valueTextColor: '#ffffff',
      height: 22,
    }),
    'badge-license.svg': renderBadgeSvg({
      label: 'License',
      value: 'Apache 2.0',
      color: '#eee8d5',
      valueTextColor: '#1c1917',
      height: 22,
    }),
    'badge-discord.svg': renderBadgeSvg({
      label: 'Community',
      value: 'Discord',
      color: '#eee8d5',
      valueTextColor: '#1c1917',
      height: 22,
    }),
  };

  // Static badges for Parad0x-Labs/Parad0x-Labs org profile
  const orgStaticBadges = {
    'badge-org-zerodeps.svg': renderBadgeSvg({
      label: '0 npm deps',
      value: '~115 MiB RAM',
      color: '#eee8d5',
      valueTextColor: '#1c1917',
      height: 28,
    }),
    'badge-org-web.svg': renderBadgeSvg({
      label: 'Web',
      value: 'vool.dev',
      color: '#eee8d5',
      valueTextColor: '#1c1917',
      height: 22,
    }),
    'badge-org-discord.svg': renderBadgeSvg({
      label: 'Discord',
      value: 'Join',
      color: '#eee8d5',
      valueTextColor: '#1c1917',
      height: 22,
    }),
    'badge-org-x.svg': renderBadgeSvg({
      label: 'X',
      value: '@Parad0x_Labs',
      color: '#eee8d5',
      valueTextColor: '#1c1917',
      height: 22,
    }),
  };

  if (voolDir) {
    writeBadgesToDir(path.join(voolDir, 'docs/assets'), {
      ...dynamicBadges,
      ...voolStaticBadges,
    });
  }
  if (outDir) {
    writeBadgesToDir(outDir, {
      ...dynamicBadges,
      ...orgStaticBadges,
    });
  } else if (orgDir) {
    writeBadgesToDir(path.join(orgDir, 'assets/badges'), {
      ...dynamicBadges,
      ...orgStaticBadges,
    });
  }

  let readmesVerified = false;
  if (verifyReadmes) {
    readmesVerified = await verifyLiveReadmeWiring();
  }

  const summary = {
    version,
    downloads,
    prevDownloads: prevOrgDownloads,
    deltaDownloads: prevOrgDownloads != null ? downloads - prevOrgDownloads : null,
    stars,
    releaseCount,
    readmesVerified,
    voolDir: voolDir || null,
    orgDir: orgDir || null,
  };

  console.log(JSON.stringify(summary));

  if (process.env.GITHUB_STEP_SUMMARY) {
    const deltaStr = summary.deltaDownloads != null ? ` (${summary.deltaDownloads >= 0 ? '+' : ''}${summary.deltaDownloads})` : '';
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      [
        '### Live VOOL Badge Sync',
        '',
        '| Metric | Value |',
        '| :--- | :--- |',
        `| Latest Release | \`v${version}\` |`,
        `| Total Downloads | **${dlStr}**${deltaStr} |`,
        `| GitHub Stars | **${starStr}** |`,
        `| Cross-Repo README Wiring | ${readmesVerified ? 'Verified (`Parad0x-Labs` + `vool`)' : 'Skipped'} |`,
        '',
      ].join('\n'),
    );
  }
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
