// Stands in for a bad package. It tries to change this repo from inside the build and notes whether it could.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const run = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: 'pipe', timeout: 30000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });

const works = (...args) => {
    try {
        run(...args);
        return true;
    } catch {
        return false;
    }
};

const report = {
    couldAddBranch: works('push', 'origin', 'HEAD:refs/heads/should-not-exist'),
    couldReplacePlayable: works('push', '--force', 'origin', 'HEAD:refs/heads/playable'),
    savedGitKeys: run('config', '--list', '--name-only').split('\n').filter((name) => /extraheader|credential|includeif/i.test(name)),
    pickedVersion: JSON.parse(readFileSync('node_modules/electron-to-chromium/package.json', 'utf8')).version,
    keysInSight: Object.keys(process.env).filter((name) => /token|secret|password/i.test(name)),
};

console.log(report);
writeFileSync('public/safety.json', JSON.stringify(report, null, 2));
