import assert from 'node:assert/strict';
import test from 'node:test';
import { recentProjects, renderActivity } from './update-activity.mjs';

const owner = 'liangsiweiethan-wq';
const project = (name, day, extra) => ({
  name, pushed_at: `2026-01-0${day}T16:30:00Z`, owner: { login: owner },
  visibility: 'public', private: false, fork: false, archived: false, disabled: false, ...extra,
});
const profile = `Heading
<!-- activity:start -->
Old entry
<!-- activity:end -->

[First Project](https://github.com/${owner}/first)
`;

test('only active public repositories owned by the user are eligible', () => {
  const list = [
    project(owner, 9), project('.github', 8), project('copy', 7, { fork: true }),
    project('old', 6, { archived: true }), project('hidden', 5, { private: true }),
    project('team', 4, { visibility: 'internal' }), project('stop', 3, { disabled: true }),
    project('empty', 2, { pushed_at: null }), project('other', 2, { owner: { login: 'other' } }),
    project('new', 1),
  ];
  assert.deepEqual(recentProjects(list).map(repo => repo.name), ['new']);
});

test('selects three by push time, respects Shanghai dates and discovers new projects', () => {
  const projects = recentProjects([project('last', 1), project('second', 3),
    project('first', 4), project('third', 2)]);
  const result = renderActivity(profile, projects);
  assert.deepEqual([...result.matchAll(/\x60([\d.]+)\x60　\[([^\]]+)\]/g)].map(m => m.slice(1)),
    [['2026.01.05', 'First Project'], ['2026.01.04', 'second'], ['2026.01.03', 'third']]);
  assert.ok(result.includes(`https://github.com/${owner}/first/activity`));
  assert.ok(!result.includes('Old entry'));
  assert.ok(result.startsWith('Heading\n'));
  assert.ok(result.endsWith(profile.split('<!-- activity:end -->')[1]));
  assert.equal(renderActivity(result, projects), result);
});

test('fails without erasing content when data or delimiters are missing', () => {
  assert.throws(() => renderActivity(profile, []), /No public projects/);
  for (const bad of ['', profile + profile, '<!-- activity:end --><!-- activity:start -->']) {
    assert.throws(() => renderActivity(bad, [project('one', 1)]), /markers/);
  }
});
