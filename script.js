function toggleTheme() {
    // 1. Находим основной элемент, к которому будем применять класс: <body>
    const body = document.body;
    
    // 2. Используем метод .classList.toggle()
    // Этот метод проверяет: 
    // - Если класса 'dark-theme' нет, он его добавляет.
    // - Если класс 'dark-theme' есть, он его удаляет.
    body.classList.toggle('dark-theme');

    // 3. Также изменим текст кнопки для лучшего UX (по желанию)
    const button = document.querySelector('button');
    if (body.classList.contains('dark-theme')) {
        button.textContent = "Сменить на Светлую Тему";
    } else {
        button.textContent = "Сменить на Темную Тему";
    }
}