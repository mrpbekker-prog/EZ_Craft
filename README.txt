Albion Calculator — PWA
=======================

Состав архива:
  index.html          — приложение (логика не менялась)
  manifest.webmanifest — манифест PWA
  sw.js               — service worker (офлайн-кеш интерфейса)
  icon-192.png        — иконка 192x192
  icon-512.png        — иконка 512x512 (+ maskable)
  README.txt          — этот файл

Как развернуть на GitHub Pages:
1. Создайте репозиторий на github.com (например, albion-calculator).
2. Загрузите ВСЕ файлы из архива в корень репозитория
   (Add file -> Upload files, перетащите всё сразу).
3. Settings -> Pages -> Branch: main, папка /(root) -> Save.
4. Через 1–2 минуты откроется адрес вида
   https://ваш-ник.github.io/albion-calculator/
5. Откройте его в браузере: в меню браузера появится
   «Установить приложение» (или кнопка в шапке).

Важно:
- Service worker работает только по https (или на localhost).
  Если открыть index.html двойным кликом (file://), приложение
  будет работать как раньше, просто без установки и офлайн-кеша.
- Каталог предметов и картинки по-прежнему тянутся с внешних
  источников (render.albiononline.com, jsDelivr/GitHub) — service
  worker их намеренно не кеширует, чтобы цены/каталог оставались свежими.
