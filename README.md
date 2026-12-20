<h1 align="center">Cartoon Studio · 2D-анимация в Codex</h1>

<p align="center">
  <a href="https://skullkon.github.io/cartoon-studio/motion/first-snow.mp4"><strong>Первый снег со звуком</strong></a> ·
  <a href="https://skullkon.github.io/cartoon-studio/motion/express.html"><strong>Смотреть драку со звуком</strong></a> ·
  <a href="https://skullkon.github.io/cartoon-studio/motion/box.html">Ничуть не тяжело · 1.2</a> ·
  <a href="https://github.com/skullkon/cartoon-studio/releases/latest/download/Cartoon-Studio.zip">Скачать ZIP</a> ·
  <a href="https://skullkon.github.io/cartoon-studio/#install">Установка</a> ·
  <a href="README.en.md">English</a> ·
  <a href="LICENSE">MIT</a>
</p>

<p align="center">
  <a href="https://skullkon.github.io/cartoon-studio/motion/first-snow.mp4"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/first-snow-still.webp"><img src="docs/motion/first-snow.webp" width="512" alt="Девушка слышит мяуканье, замечает котёнка в заснеженном парке и гладит его."></picture></a>
</p>

<p align="center"><strong>Первый снег</strong> · 13,4 секунды · 1440 × 1440 · 30 fps<br>
  <a href="https://skullkon.github.io/cartoon-studio/motion/first-snow.mp4"><strong>Смотреть ролик со звуком</strong></a> · <a href="plugins/cartoon-studio/skills/cartoon-studio/examples/first-snow">Код и лист поз</a>
</p>

**Cartoon Studio** — открытый навык для OpenAI Codex. Опишите сцену обычными словами. Codex рисует персонажей в SVG, ставит действие и показывает результат в браузере. Для сериала можно сохранить героев, стиль и голоса между выпусками.

## Первый снег · от рисунка к движению

В первом кадре оживает портрет. Для остальных планов с девушкой использован один рисунок в профиль. Код наклоняет голову, двигает пряди и ведёт кисть за макушкой котёнка. Котёнок и парк нарисованы на Canvas. Откройте `sheet.html` из папки примера локально, чтобы получить шесть рисунков без установки пакетов.

[Метод и шаблон запроса](plugins/cartoon-studio/skills/cartoon-studio/references/first-snow.md) · [Рисунок, код и проверка поз](plugins/cartoon-studio/skills/cartoon-studio/examples/first-snow) · [Скачать исходники из main](https://github.com/skullkon/cartoon-studio/archive/refs/heads/main.zip)

> $cartoon-studio В стиле «Первого снега» покажи, как часовщик раскрывает ладонь и выпускает бабочку. Подготовь статичную иллюстрацию героя по моему референсу, поставь жест кодом и покажи лист поз.

## Последний экспресс

<a href="https://skullkon.github.io/cartoon-studio/motion/express.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/express-still.webp"><img src="docs/motion/express.webp" width="100%" alt="Последний экспресс. На мокром перроне героиня в красном шарфе уклоняется от удара и разворачивается между двумя противниками."></picture></a>

<p align="center"><strong>Последний экспресс</strong> · 9,25 секунды · 24 fps · <a href="https://skullkon.github.io/cartoon-studio/motion/express.html">Полная сцена и замедление ¼×</a> · <a href="plugins/cartoon-studio/skills/cartoon-studio/examples/motion/express">Исходники</a></p>

В «Последнем экспрессе» три героя делят один перрон. Откройте плеер, включите звук и выберите **«Разворот»**. Стрелками сравните кадры 65 и 66. Подошва ещё на месте, а голова уже отлетает назад.

## Кто первым скрыл испуг?

<a href="https://skullkon.github.io/cartoon-studio/motion/box.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/box-still.webp"><img src="docs/motion/box.webp" width="100%" alt="Заяц передаёт хранительнице тяжёлый ларец. Оба едва успевают его подхватить."></picture></a>

**[Ничуть не тяжело](https://skullkon.github.io/cartoon-studio/motion/box.html)** · 6 секунд · 24 fps · [Исходники](plugins/cartoon-studio/skills/cartoon-studio/examples/motion/box)

Выберите «Срыв» и переключите дубль с «Ничуть не тяжело» на «Осторожно». В обоих по 17 ключевых поз. Сравните, насколько низко опускается ларец и когда герои решаются взглянуть друг на друга.

В версии 1.2 можно задать цель взгляда, сравнить удачные дубли и увидеть ошибки захвата на рисунке. При сборке рига девять школ сохраняют детали костюма из эскиза.

## Как показать вес в движении

<table>
<tr>
<td width="50%"><a href="https://skullkon.github.io/cartoon-studio/motion/parcel.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/parcel-still.webp"><img src="docs/motion/parcel.webp" width="100%" alt="Почтовый робот принимает тяжёлую посылку"></picture></a></td>
<td width="50%"><a href="https://skullkon.github.io/cartoon-studio/motion/ball.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/motion/ball-still.webp"><img src="docs/motion/ball.webp" width="100%" alt="Мяч сжимается, отскакивает и замирает"></picture></a></td>
</tr>
<tr>
<td valign="top"><a href="https://skullkon.github.io/cartoon-studio/motion/parcel.html"><strong>Почта у моря ↗</strong></a><br>Нажмите «Вес» и смените дубль. У робота сгибаются ноги, а стопы остаются на месте. В обеих версиях семь поз.</td>
<td valign="top"><a href="https://skullkon.github.io/cartoon-studio/motion/ball.html"><strong>Тяжёлый мяч ↗</strong></a><br>Включите ¼× и сравните падения. Во втором дубле мяч набирает скорость вплоть до касания пола.</td>
</tr>
</table>

Все четыре сцены нарисованы и анимированы кодом. Их можно открыть без установки и ключей API. Для своей сцены попробуйте такой запрос.

> $cartoon-studio Кот крадёт со стола тяжёлую кружку и едва не роняет её. Сыграй это без слов. Сделай кодом, проверь опору и хват. Покажи в HTML, как изменилось движение после правки.

[12 художественных школ](showcase/Schools.pdf) · [Сборка ригов](plugins/cartoon-studio/skills/cartoon-studio/references/auto-rig.md) · [Как работает проверка](plugins/cartoon-studio/skills/cartoon-studio/references/motion-review.md) · [Кот и тучка на Remotion](https://skullkon.github.io/cartoon-studio/#demo)

## Как установить Cartoon Studio в Codex

Скопируйте этот запрос в Codex на компьютере.

```text
$skill-installer Установи Мультстудию из этой папки GitHub:
https://github.com/skullkon/cartoon-studio/tree/v1.2.1/plugins/cartoon-studio/skills/cartoon-studio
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

## Как сравнить два дубля

В распакованной папке откройте `Motion/box/play.html`. Для работы с исходниками выполните в корне проекта с Node.js 20 или новее

```sh
node plugins/cartoon-studio/skills/cartoon-studio/scripts/motion.mjs init box handoff
node plugins/cartoon-studio/skills/cartoon-studio/scripts/motion.mjs review handoff comparison --all-takes --beats --focus=50 --marks --play
```

В папке comparison откройте beats.svg для сравнения поз и play.html для просмотра. Для собственной сцены начните с `init blank`.

## Как запустить драку без Codex

Скачайте ZIP и откройте `Motion/express/play.html`. Чтобы собрать плеер из исходников, выполните в корне проекта с Node.js 20 или новее

```sh
node plugins/cartoon-studio/skills/cartoon-studio/scripts/motion.mjs init express station
node plugins/cartoon-studio/skills/cartoon-studio/scripts/motion.mjs review station review --focus=65 --play
```

В `review/` появятся `play.html`, лист соседних кадров `poses.svg` и измерения в `report.json`. Измените сцену в `station/`, повторите вторую команду с новой папкой вывода и добавьте `--base=review/report.json`. Проверка отклонит рост числа поз или SVG-элементов. Она оценивает заданные точки контакта. Выразительность и плавность проверяйте при просмотре. Запускайте только доверенный код.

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
