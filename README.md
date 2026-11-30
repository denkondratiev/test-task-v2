# Test task v2

```bash
npm install
npm start      # http://localhost:8080
npm run build
```

Кожне виправлення — окремий коміт з часом і компромісами: див. `git log`.

## Виглядає дивно, але не змінював

- Смужка над "Card" зміщена на 5px вправо (`calc(50% - 20px)` при ширині 50px).
- Сяйво картки зсунуте вправо (`left: 7%`), схоже на задум.
- Рамка фокусу `#fff` не з палітри, лишив заради контрасту.

## Пропозиції

- **Окремий мінімізований CSS у production:** `mini-css-extract-plugin` + `css-minimizer-webpack-plugin` замість `style-loader`. Реалізовано й перевірено в гілці [`experiment/css-extract`](https://github.com/denkondratiev/test-task-v2/tree/experiment/css-extract): JS −6.7 KB, CSS 1.6 KB окремим файлом, вкладеність після cssnano збереглась.
- **Вкладеність CSS для старих браузерів:** розгортати під час збірки через `postcss-nesting` (`postcss-loader`) або `lightningcss` з `targets`. Заодно задати спільний `browserslist` для Babel і CSS, бо зараз JS транспілюється під цілі за замовчуванням, а CSS ні.
- **Доступність Dropdown:** aria-ролі, навігація з клавіатури.
- **Напрямок меню** перераховувати при ресайзі й скролі.
