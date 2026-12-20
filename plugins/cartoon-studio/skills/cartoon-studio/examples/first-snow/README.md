# Первый снег · First Snow

[Смотреть весь ролик со звуком · Watch the film with sound](https://skullkon.github.io/cartoon-studio/motion/first-snow.mp4) · MP4 · 1440 × 1440 · 30 fps

![Котёнок поднимает голову, девушка наклоняется, даёт обнюхать пальцы и гладит его](sheet.jpg)

Откройте [sheet.html](sheet.html) из локальной копии. Браузер нарисует шесть поз без сервера, генератора и установки пакетов. Для другого набора моментов измените массив `beats` в [scene.js](scene.js) и обновите страницу. Время указано в секундах от начала оригинала. Отрывок начинается на 1,7 с и заканчивается перед 13,4 с.

Одна [иллюстрация на прозрачном фоне](girl.png) создана в ImageGen по портрету. Портрет для примера не требуется. Голова, локоны, предплечье и кисть движутся отдельно. Котёнок, снег и парк нарисованы кодом. В [руководстве](../../references/first-snow.md) есть шаблон запроса и разбор позы.

**Попробуйте изменить жест.** Найдите в `pose()` первый взмах `[7.29, 1.14]`. Увеличьте длительность до 1,22 с и сравните позы на 7,7 и 8,2 с. Проверьте, как рука возвращается для следующего поглаживания. В папке примера запустите `node check.mjs` с Node.js 20+. Проверка считает три касания, измеряет длины плеча и предплечья, высоту пальцев и скачки кисти. Перекрытия проверьте по рисункам.

## English

Open **sheet.html** locally with **girl.png** and **scene.js** alongside it. The browser draws six stills without a server or packages. Edit the `beats` array to change the selection. Times refer to the original shot clock, from 1.7 seconds up to 13.4 seconds.

ImageGen supplied one transparent character drawing. The code controls the head, curls, forearm and hand separately and draws the park, snowfall and kitten. See the [generation template](../../references/first-snow.md#prompt) to adapt the technique to another character.

To draw one pose, load the classic script and pass a decoded image and a square canvas. Call `frame` with a different time to sample any point in the action.

```js
const scene = firstSnow(image);
scene.frame(canvas, 9.6);
const { wx, wy, joints } = scene.sample(9.6);
```

Try changing the first stroke in `pose()` from `[7.29, 1.14]` to `[7.29, 1.22]`. Compare 7.7 and 8.2 seconds. Run `node check.mjs` to check the original gesture's arm lengths, fingertip travel, contact height and reactions. Inspect the drawings for overlaps.

<details>
<summary>Исходный запрос для рисунка · Original ImageGen prompt</summary>

Paint one new animation cel of this exact adult woman from the reference, seen in a new full body crouching pose facing LEFT in profile, as a single isolated transparent cutout for compositing. Square format, high resolution. Extremely important match the exact illustration style and identity in the photo: beautiful mature face gazing DOWN to the lower left with a tender subtle smile on her closed burgundy lips, head gracefully tilted down, softly lit blue eyes, gold wire aviator glasses, little pearl drop earring, long wavy chestnut brown hair catching warm amber edge light and curved wispy flyaways, merlot burgundy knitted turtleneck long sleeve sweater, charcoal blue jeans, dark brown leather ankle boots. Semi-realistic feature-film hand-drawn digital animation style, restrained delicate contours and warm muted layered painterly shading exactly like source. Cool winter light, warm reflected face light. Entire figure contained in frame including both boots and fingertips. Camera at knee height, strict side profile of her LEFT-facing pose, naturally squatting down on her heels, knees bent deeply, upper body leaning forward toward the left, face over her knees, her weight balanced, elegant anatomically natural proportions. Far arm resting on her far knee. IMPORTANT the NEAR ARM reaching out toward the LEFT is very clearly visible as she reaches forward and down to pet an imaginary little kitten just outside frame. Elbow bent near her knee and forearm extended horizontally toward left, palm facing DOWN with gently curved delicate fingers at the far left side of the image about two thirds from top; show visible space under forearm and above forearm, so she could stroke a kitten's head. NO cat, no props, no scenery, no snow, no ground, no text, no marks. Just the woman cut out on transparent.

</details>
