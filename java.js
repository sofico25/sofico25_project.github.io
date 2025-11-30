// Mobile Menu Toggle
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Mobile dropdown toggle
document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const dropdownMenu = this.nextElementSibling;
            dropdownMenu.classList.toggle('active');
        }
    });
});

// History Show/Hide Functions
function showFullHistory() {
    document.getElementById('historyShort').style.display = 'none';
    document.getElementById('historyFull').style.display = 'block';
}

function hideFullHistory() {
    document.getElementById('historyFull').style.display = 'none';
    document.getElementById('historyShort').style.display = 'block';
}

// Функция отображения ошибок
function showFormErrors(errors) {
    const errorsContainer = document.getElementById('formErrors');
    errorsContainer.innerHTML = '';
    
    if (errors.length > 0) {
        errors.forEach(error => {
            const errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.textContent = error;
            errorsContainer.appendChild(errorElement);
        });
        errorsContainer.classList.add('active');
    } else {
        errorsContainer.classList.remove('active');
    }
}

// Функция отображения успешной отправки
function showFormSuccess(message) {
    const errorsContainer = document.getElementById('formErrors');
    errorsContainer.innerHTML = '';
    
    const successElement = document.createElement('div');
    successElement.className = 'form-success active';
    successElement.textContent = message;
    errorsContainer.appendChild(successElement);
    errorsContainer.classList.add('active');
}

// Функция валидации формы
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const agree = document.getElementById('agree').checked;
    
    const errors = [];
    
    if (name === '') {
        errors.push('Пожалуйста, введите ваше имя');
    }
    
    if (email === '') {
        errors.push('Пожалуйста, введите ваш email');
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push('Пожалуйста, введите корректный email адрес');
        }
    }
    
    if (message === '') {
        errors.push('Пожалуйста, введите ваше сообщение');
    } else if (message.length < 10) {
        errors.push('Сообщение должно содержать не менее 10 символов');
    }
    
    if (!agree) {
        errors.push('Пожалуйста, согласитесь с обработкой персональных данных');
    }
    
    return errors;
}

// Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Скрываем предыдущие сообщения
    document.getElementById('formErrors').classList.remove('active');
    
    // Валидация формы
    const errors = validateForm();
    
    if (errors.length > 0) {
        showFormErrors(errors);
        return false;
    }
    
    // Показываем индикатор загрузки
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    
    // Имитация отправки формы
    setTimeout(() => {
        showFormSuccess('Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.');
        document.getElementById('contactForm').reset();
        
        // Восстанавливаем кнопку
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Автоматически скрываем сообщение об успехе через 5 секунд
        setTimeout(() => {
            document.getElementById('formErrors').classList.remove('active');
        }, 5000);
    }, 1000);
});

// Очистка ошибок при изменении полей формы
document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(field => {
    field.addEventListener('input', function() {
        document.getElementById('formErrors').classList.remove('active');
    });
});

document.getElementById('agree').addEventListener('change', function() {
    document.getElementById('formErrors').classList.remove('active');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        
        // Если это ссылка на "Главная" или "#home", прокручиваем в самый верх
        if (href === '#home' || href === '#') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            // Для остальных якорных ссылок
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
        
        // Close mobile menu after clicking
        if (window.innerWidth <= 768) {
            document.querySelector('.nav-links').classList.remove('active');
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.classList.remove('active');
            });
        }
    });
});

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        nav.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});

// Close dropdowns when clicking outside
document.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
        if (!e.target.closest('.dropdown-parent')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.classList.remove('active');
            });
        }
    }
});

// Resize handler to reset mobile menu on desktop
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.querySelector('.nav-links').classList.remove('active');
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.classList.remove('active');
        });
    }
});

// Scroll to top when clicking on logo
document.querySelector('.logo').addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});