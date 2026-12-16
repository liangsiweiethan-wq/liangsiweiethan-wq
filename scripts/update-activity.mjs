import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';

const owner = 'liangsiweiethan-wq';
const start = '<!-- activity:start -->';
const end = '<!-- activity:end -->';
const calendar = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function recentProjects(repos) {
  return repos
    .filter(repo => repo.owner.login === owner && repo.visibility === 'public' &&
      !repo.private && !repo.fork && !repo.archived && !repo.disabled &&
      ![owner, '.github'].includes(repo.name.toLowerCase()) && repo.pushed_at)
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at) || a.name.localeCompare(b.name));
}

function loadProjects() {
  const endpoint = `users/${owner}/repos?type=owner&sort=pushed&direction=desc&per_page=100`;
  const pages = execFileSync('gh', ['api', endpoint, '--paginate', '--slurp'], { encoding: 'utf8' });
  return recentProjects(JSON.parse(pages).flat());
}

export function renderActivity(readme, projects) {
  if (readme.split(start).length !== 2 || readme.split(end).length !== 2 ||
      readme.indexOf(end) < readme.indexOf(start)) throw new Error('Check README activity markers');
  if (!projects.length) throw new Error('No public projects found. Keeping the existing activity.');

  const before = readme.slice(0, readme.indexOf(start) + start.length);
  const after = readme.slice(readme.indexOf(end));
  // Reuse project names from the profile without reading stale entries from the feed.
  const names = new Map();
  for (const [, title, user, repo] of (before + after).matchAll(/\[([^\]\n]+)\]\(https:\/\/github\.com\/([^/]+)\/([\w.-]+)\)/g)) {
    if (user === owner) names.set(repo, title);
  }
  const links = projects.slice(0, 3).map(({ name, pushed_at }) => {
    const day = calendar.format(new Date(pushed_at)).replaceAll('-', '.');
    return `> \`${day}\`　[${names.get(name) ?? name}](https://github.com/${owner}/${name}/activity)`;
  });
  return `${before}\n\n> **最近更新**　[全部仓库 ↗](https://github.com/${owner}?tab=repositories)<br>\n${links.join('<br>\n')}\n\n${after}`;
}

if (import.meta.main) {
  const path = new URL('../README.md', import.meta.url);
  const readme = await readFile(path, 'utf8');
  const projects = loadProjects();
  const updated = renderActivity(readme, projects);
  console.log('Recent pushes:', projects.slice(0, 6).map(repo => repo.name).join(', '));
  if (updated !== readme) await writeFile(path, updated);
  else console.log('README unchanged');
}
