# React Practice & Homework (`my-app`)

Учебный репозиторий с практическими и домашними заданиями по React (создан на базе Create React App).

## Структура проекта

```text
src/
├── App.js          # Точка входа (подключение текущего компонента)
├── index.js        # Рендер корневого компонента
├── style.css       # Общие стили
├── MyContext.js    # Пример контекста
├── User.jsx        # Учебный компонент User
├── ClassRoom/      # Задания и примеры с занятий (состояние, формы, массивы, хуки, ref, memo, context)
├── HomeWork/       # Домашние задания (основы JSX, переменные, массивы, объекты, теги)
├── Context/        # Практика по React Context (Parent/Daughter/Grandson, BigBox/MiddleBox/SmallBox)
└── Cat/            # Изображения для учебных заданий
```

## Запуск проекта

1. Установить зависимости (если ещё не установлены):
   ```bash
   npm install
   ```

2. Запустить в режиме разработки:
   ```bash
   npm start
   ```
   Приложение откроется по адресу `http://localhost:3000`.

3. Собрать production-версию:
   ```bash
   npm run build
   ```
