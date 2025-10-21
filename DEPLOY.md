# 🚀 Инструкция по деплою на GitHub Pages

## Шаг 1: Подготовка репозитория

1. Создайте репозиторий на GitHub (если еще не создан)
2. Убедитесь, что название репозитория - `site` (или измените `base` в `vite.config.js`)

## Шаг 2: Настройка GitHub Pages

1. Перейдите в настройки репозитория: **Settings** → **Pages**
2. В разделе **Build and deployment**:
   - **Source**: выберите `GitHub Actions`

## Шаг 3: Загрузка кода

```bash
# Инициализируйте git (если еще не инициализирован)
git init

# Добавьте все файлы
git add .

# Сделайте первый коммит
git commit -m "Initial commit"

# Добавьте удаленный репозиторий (замените YOUR_USERNAME на ваше имя пользователя)
git remote add origin https://github.com/YOUR_USERNAME/site.git

# Переименуйте ветку в main (если нужно)
git branch -M main

# Отправьте код на GitHub
git push -u origin main
```

## Шаг 4: Автоматический деплой

После push кода на GitHub:
1. Откройте вкладку **Actions** в репозитории
2. Вы увидите запущенный workflow "Deploy to GitHub Pages"
3. Дождитесь завершения (обычно 1-2 минуты)
4. Сайт будет доступен по адресу: `https://YOUR_USERNAME.github.io/site/`

## Важные замечания

### Изменение базового пути

Если ваш репозиторий называется не `site`, измените в файле `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  base: '/название-вашего-репозитория/',
})
```

Для основного сайта пользователя (репозиторий `USERNAME.github.io`):
```js
base: '/',
```

### Обновление сайта

Каждый раз, когда вы делаете `git push` в ветку `main`, сайт автоматически обновится!

```bash
# Внесите изменения в код
git add .
git commit -m "Update content"
git push
```

## Проверка статуса деплоя

1. Откройте **Actions** в репозитории
2. Посмотрите статус последнего workflow
3. Зеленая галочка ✓ = успешный деплой
4. Красный крестик ✗ = ошибка (смотрите логи)

## Устранение проблем

### Ошибка 404

- Проверьте, что в настройках Pages выбран **GitHub Actions**
- Убедитесь, что `base` в `vite.config.js` соответствует названию репозитория

### Workflow не запускается

- Проверьте, что файл `.github/workflows/deploy.yml` создан
- Убедитесь, что вы делаете push в ветку `main`

### Права доступа

В **Settings** → **Actions** → **General** → **Workflow permissions**:
- Выберите "Read and write permissions"
- Включите "Allow GitHub Actions to create and approve pull requests"

---

🎉 Готово! Ваш сайт работает на GitHub Pages!

