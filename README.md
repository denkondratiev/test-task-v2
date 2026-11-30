# Test task v2

```bash
npm install
npm start      # http://localhost:8080
npm run build
```

Кожне виправлення — окремий коміт з часом і компромісами: див. `git log`.

Структура `src` змінилась відносно таблиці в `TASK.md`: `greeting.js` → `helpers.js`, логіка Dropdown винесена в `src/hooks/`.

## Виглядає дивно, але не змінював

- Смужка над "Card" зміщена на 5px вправо (`calc(50% - 20px)` при ширині 50px).
- Сяйво картки зміщене вправо від центру (в оригіналі `left: 7%` у `::after`), схоже на задум; позицію збережено при перенесенні в `background`.
- Рамка фокусу `#fff` не з палітри, лишив заради контрасту.

## Пропозиції

- **Окремий мінімізований CSS у production:** `mini-css-extract-plugin` + `css-minimizer-webpack-plugin` замість `style-loader`. Реалізовано й перевірено в гілці [`experiment/css-extract`](https://github.com/denkondratiev/test-task-v2/tree/experiment/css-extract): JS −6.7 KB, CSS 1.6 KB окремим файлом, вкладеність після cssnano збереглась. Не в `main`, бо потребує нових пакетів.
- **Вкладеність CSS для старих браузерів:** нативна вкладеність потребує Chrome 120+ / Safari 17.2+ / Firefox 117+. Розгортати під час збірки через `postcss-nesting` (`postcss-loader`) або `lightningcss` з `targets`. Заодно задати спільний `browserslist`: зараз Babel без цілей транспілює JS до ES5, а CSS лишається лише для нових браузерів.
- **Доступність Dropdown:** aria-ролі, навігація з клавіатури.
- **Напрямок меню** перераховувати при ресайзі й скролі.
