import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

const src = fileURLToPath(new URL('./plugins/cartoon-studio/skills/cartoon-studio/', import.meta.url));
const dest = path.join(os.homedir(), '.agents', 'skills', 'cartoon-studio');
if (!fs.existsSync(path.join(src, 'SKILL.md'))) {
  console.error('Распакуйте архив полностью и запустите установку из папки Cartoon-Studio.');
  process.exitCode = 1;
} else if (fs.existsSync(dest)) {
  console.error('Эта папка уже существует. Сохранённая версия осталась без изменений.', dest);
  process.exitCode = 1;
} else {
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.cpSync(src, dest, {recursive: true, force: false, errorOnExist: true});
  console.log('Мультстудия установлена в', dest);
  console.log('Откройте новый чат в Codex. Напишите «$cartoon-studio Давай создадим мой мультсериал».');
}
