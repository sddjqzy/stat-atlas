// StatAtlas 的交卷程序（Node 22，只用标准库）：把 app/ 与 screenshots/
// 从本仓库复制到 /output（本地用 MAKEFUN_OUTPUT_DIR 代替），再用
// vendor/makefun-frontend.ts 的 buildDossier 写出 /output/dossier.json。
// vendor/makefun-frontend.ts 是 kit 原样复制的文件，不要改动它，
// 否则评分器自己重算的 dossier 会与这份对不上。
//
// 本地验证：
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// 两次运行必须写出逐字节相同的内容。

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// 与评分器同一套上限：dossier 正文最多 160 KiB；截图最多 4 张、
// 每张最多 256 KiB；app/ 最多 993 个文件与目录、共最多 16 MiB。
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
