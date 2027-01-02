import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, unlinkSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const web = resolve(import.meta.dirname, '../..');
export const output = resolve(web, '../docs/tmp/screenshots');
export const comparison = join(output, 'comparison');

function git(...args) {
  return execFileSync('git', ['-C', resolve(web, '..'), ...args], { encoding: 'utf8' }).trim();
}

export function resolveBase(ref) {
  return git('rev-parse', '--verify', '--end-of-options', `${ref}^{commit}`);
}

// Только стенд каталога. Стили и реализация shared/ui всегда берутся из зафиксированной версии.
export function checkout(dir, commit) {
  // Распаковка не затрагивает индекс и рабочие файлы пользователя.
  const archive = join(dir, 'base.tar');

  git('archive', '--format=tar', `--output=${archive}`, commit, 'web');
  execFileSync('tar', ['-xf', archive, '-C', dir]);
  unlinkSync(archive);

  const root = join(dir, 'web');

  for (const name of ['package.json', 'pnpm-lock.yaml']) {
    if (!existsSync(join(root, name))) throw Error(name);
  }

  const catalog = 'src/app/routes/design-system.tsx';

  if (!existsSync(join(root, catalog)) && existsSync(join(web, catalog))) {
    for (const file of [
      catalog,
      'src/app/devtools/design-system.tsx',
      'src/app/layouts/require-session.tsx',
      'src/pages/design-system',
    ]) {
      cpSync(join(web, file), join(root, file), { recursive: true });
    }

    console.log(`Каталог добавлен как стенд для компонентов из ${commit}`);
  }

  return root;
}
