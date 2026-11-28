# Albion Calculator

Калькулятор ресурсов и материалов для Albion Online: склад, крафт с актуальными
рецептами (переработка T4→2, T5→3, T6→4, T7→5, T8→5+1 материал; броня — один
ресурс: шлем 8, броня 16, сапоги 8; у каждого типа оружия свой рецепт) и расчёт
прибыли по живым ценам с albion-online-data.com.

## Файлы

- `index.html` — всё приложение (HTML + CSS + JS в одном файле)
- `sw.js` — service worker (офлайн-режим PWA)
- `manifest.webmanifest` — манифест PWA
- `icon-192.png`, `icon-512.png` — иконки

## Публикация на GitHub Pages

1. Создайте репозиторий и загрузите файлы из этой папки в корень:

```bash
git init
git add .
git commit -m "Albion Calculator"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/albion-calculator.git
git push -u origin main
```

2. В настройках репозитория: Settings → Pages → Source: `Deploy from a branch`,
   ветка `main`, папка `/ (root)` → Save.

3. Через минуту приложение будет доступно по адресу
   `https://ВАШ_ЛОГИН.github.io/albion-calculator/` — откройте его на телефоне и
   нажмите «Установить приложение», чтобы получить PWA.

Service worker работает только по HTTPS (или на localhost) — на GitHub Pages
всё уже в порядке.

## Примечания

- Цены берутся с открытого API albion-online-data.com (серверы Европа/Америка/Азия).
- Каталог предметов грузится из ao-bin-dumps и кэшируется в localStorage.
- Рецепты, помеченные в коде комментарием «сверить при случае», стоит один раз
  перепроверить в игре или на albiononline2d.com (раздел craftingrequirements).
