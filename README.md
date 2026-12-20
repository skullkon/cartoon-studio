<p align="center">
  <a href="https://github.com/skullkon/cartoon-studio/releases/latest/download/Demo.mp4"><img src="docs/cartoon-studio.gif" width="100%" alt="Cartoon Studio. Кот просит тучку полить цветок. Тучка раскрывает над цветком зонт и поливает кота."></a>
</p>

<h1 align="center">Cartoon Studio для Codex · Как создать свой мультсериал</h1>

<p align="center">
  <strong>Придумайте своих героев один раз. Снимайте с ними новые серии в любом чате.</strong>
</p>

<p align="center">
  <a href="https://github.com/skullkon/cartoon-studio/releases/latest/download/Cartoon-Studio.zip"><strong>Скачать ZIP</strong></a> ·
  <a href="https://github.com/skullkon/cartoon-studio/releases/latest/download/Demo.mp4">Демо со звуком · 7 сек</a> ·
  <a href="https://skullkon.github.io/cartoon-studio/">Пошаговая инструкция</a> ·
  <a href="README.en.md">English</a> ·
  <a href="LICENSE">MIT</a>
</p>

**Cartoon Studio («Мультстудия») от [skullkon](https://github.com/skullkon)** — открытый навык и плагин для OpenAI Codex. С ним можно сделать 2D-мультфильм по сценарию, а затем снять новые серии с теми же персонажами. Codex рисует героев в SVG, анимирует их и собирает видео через Remotion. Вы получаете **MP4, исходники, субтитры и отдельные дорожки звука**.

[Посмотреть пример с котом и тучкой и разобрать его по кадрам](https://skullkon.github.io/cartoon-studio/#demo) · [Как сохранить героев между сериями](https://skullkon.github.io/cartoon-studio/#faq)

## Как установить Cartoon Studio в Codex

Скопируйте этот запрос в Codex на компьютере.

```text
$skill-installer Установи Мультстудию из этой папки GitHub:
https://github.com/skullkon/cartoon-studio/tree/v1.0.0/plugins/cartoon-studio/skills/cartoon-studio
```

Откройте в Codex пустую папку для сериала и начните новый чат. Если навык не появился, перезапустите Codex.

<details>
<summary><strong>Установка из ZIP или через Codex CLI</strong></summary>

Выберите один из способов, чтобы избежать дубликатов.

**Без терминала.** [Скачайте архив](https://github.com/skullkon/cartoon-studio/releases/latest/download/Cartoon-Studio.zip), распакуйте и откройте папку Cartoon-Studio в Codex. Напишите «Установи Мультстудию из этой папки. Проверь install.mjs и запусти его через Node. Если Node пока нет, скопируй plugins/cartoon-studio/skills/cartoon-studio в ~/.agents/skills/ без замены существующей версии».

**Через Node.js.** В распакованной папке запустите `node install.mjs`. Установщик копирует навык в домашний каталог и оставляет существующую версию без изменений.

**Как плагин в Codex CLI.** Понадобятся Git и Codex CLI с поддержкой плагинов.

```sh
codex plugin marketplace add skullkon/cartoon-studio
codex plugin add cartoon-studio@cartoon-workshop
```

Выберите Мультстудию в списке плагинов. Для удаления плагина используйте `codex plugin remove cartoon-studio@cartoon-workshop`. При установке навыка отдельно удалите только его папку. Все свои сериалы храните за пределами установки.

</details>

## Как сделать первый мультфильм по сценарию

Попробуйте этот сюжет или замените его своим.

```text
$cartoon-studio Давай снимем мультсериал про крошечную почту для великанов.
Покажи одну и ту же сцену в трёх стилях. Почтальон пытается поднять марку.
Хочу выбрать рисунок, потом придумать героев, темы и снять первую серию.
```

| Этап | Что написать дальше |
| --- | --- |
| **Герои** | «Беру второй рисунок. Покажи почтальона и его напарницу рядом. Как каждый из них прячет ошибку?» |
| **Темы** | «Сохрани героев. Придумай десять историй. Покажи первый и последний кадр трёх лучших». |
| **Пилот** | «Сними вторую историю за 20 секунд в формате 9:16. Добавь шумы, музыку и субтитры. Сохрани MP4 и исходники. Обойдись без платных сервисов». |
| **Следующая серия** | «Открой папку сериала, посмотри пилот. Сохрани героев и голоса. Придумай новый конфликт, который решается без слов». |

**Можно ли взять сценарий из ChatGPT?** Да. Сохраните его в папке проекта или вставьте в запрос Codex. Попросите разбить текст на планы и реплики, показать раскадровку и собрать пилот. Для запуска команд и рендера нужен Codex с доступом к файлам.

**Как снять мультфильм для YouTube Shorts, Reels или TikTok?** Попросите вертикальный кадр 9:16 и короткие субтитры с подсветкой слов. Для горизонтального выпуска выберите 16:9. Можно приложить свои рисунки. Кот и тучка из демо в новый проект не переносятся.

## Попробовать на готовом примере

```text
$cartoon-studio Проверь окружение и собери демо в новой папке.
Покажи MP4, кадр с зонтом и отдельные дорожки звука.
```

В демо четыре плана. Кот и тучка говорят музыкальными звуками, а смысл передают субтитры. Для сборки примера ключи API не нужны. Для обычной речи подойдут свои записи, системные голоса macOS или установленный eSpeak NG. Доступ к внешним голосовым сервисам в комплект не входит.

<details>
<summary><strong>Собрать демо из исходников без Codex</strong></summary>

Из корня скачанного проекта выполните

```sh
node plugins/cartoon-studio/skills/cartoon-studio/scripts/studio.mjs demo demo-project
cd demo-project
npm ci
npm run check
npm run frames -- 11 67 140 187
npm run render
npm run qa
```

Откройте `out/film.mp4`. Для интерактивного просмотра используйте `npm run dev`. Проект сохраняет субтитры в `episode.srt`, монтажный лист в `shots.tsv`, дорожки в `stems/`. Команда `qa` проверяет видео через FFmpeg и ffprobe.

</details>

## Что понадобится

- **Для идей и эскизов** достаточно Codex с доступом к папке проекта. Векторные рисунки можно сделать без внешнего генератора.
- **Для видео** установите [Node.js с npm](https://nodejs.org/) и обеспечьте доступ к интернету для первой загрузки зависимостей и Chromium. Рекомендуем Node.js 24.
- **Для импорта речи и проверки MP4** понадобятся [FFmpeg и ffprobe](https://ffmpeg.org/download.html) в PATH.

Шаблон поддерживает **1080 × 1920** и **1920 × 1080** при 30 кадрах/с. При смене формата попросите Codex перестроить планы и титры. Сборку и установку проверяли на macOS.

## Как сохранить одних и тех же персонажей в разных сериях

Храните всю папку сериала. В `bible.md` лежат утверждённые решения, в `art/` рисунки, в `topics.tsv` журнал идей. Внутри `episodes/` каждая серия получает собственную копию материалов. Изменения в следующей серии не переписывают пилот.

[Стиль и герои](plugins/cartoon-studio/skills/cartoon-studio/references/world.md) · [Сценарии](plugins/cartoon-studio/skills/cartoon-studio/references/stories.md) · [Режиссура и звук](plugins/cartoon-studio/skills/cartoon-studio/references/direction.md) · [Сборка](plugins/cartoon-studio/skills/cartoon-studio/references/build.md)

## Обратная связь

[Сообщить об ошибке или предложить идею](https://github.com/skullkon/cartoon-studio/issues/new). Укажите операционную систему, версию Node.js и шаг, на котором возникла проблема. Уберите из примеров ключи, личные данные и частные записи.

Код и шаблоны распространяются по [лицензии MIT](LICENSE). У зависимостей действуют собственные лицензии, включая [условия Remotion](https://www.remotion.dev/license). Независимый проект сообщества.
