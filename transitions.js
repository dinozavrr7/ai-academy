// Плавные переходы между страницами
document.addEventListener('DOMContentLoaded', () => {
    // Анимация появления страницы
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 10);

    // Обработка кликов по ссылкам навигации
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Проверяем, что это не текущая страница
            if (!link.classList.contains('active')) {
                e.preventDefault();
                
                // Анимация исчезновения
                document.body.style.opacity = '0';
                
                // Переход на новую страницу после анимации
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    });
});
