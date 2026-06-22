// СЛАЙДЕР
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

let slideInterval = setInterval(nextSlide, 5000); 

// Клик по точкам
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        showSlide(index);
        slideInterval = setInterval(nextSlide, 800);
    });
});

// ПЛАВНЫЙ СКРОЛЛ ПО МЕНЮ
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ВРАЧИ - переключение вкладок
const doctorTabs = document.querySelectorAll('.tab-btn');
const doctorCards = document.querySelectorAll('.doctor-card');

doctorTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const doctorType = tab.dataset.doctor;
        
        // Убираем active со всех кнопок и карточек
        doctorTabs.forEach(t => t.classList.remove('active'));
        doctorCards.forEach(c => c.classList.remove('active'));
        
        // Добавляем active нажатой кнопке
        tab.classList.add('active');
        
        // Показываем нужную карточку
        const activeCard = document.querySelector(`.doctor-card[data-doctor="${doctorType}"]`);
        if (activeCard) {
            activeCard.classList.add('active');
        }
    });
});

// УСЛУГИ - переключение вкладок
const serviceTabs = document.querySelectorAll('.service-tab');
const serviceCards = document.querySelectorAll('.service-card');

serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const serviceType = tab.dataset.service;
        
        // Убираем active со всех кнопок и карточек
        serviceTabs.forEach(t => t.classList.remove('active'));
        serviceCards.forEach(c => c.classList.remove('active'));
        
        // Добавляем active нажатой кнопке
        tab.classList.add('active');
        
        // Показываем нужную карточку
        const activeCard = document.querySelector(`.service-card[data-service="${serviceType}"]`);
        if (activeCard) {
            activeCard.classList.add('active');
        }
    });
});

// АККОРДЕОН
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    
    header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Закрываем все
        accordionItems.forEach(i => i.classList.remove('active'));
        
        // Если не было активно, открываем текущее
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// МОДАЛЬНЫЕ ОКНА - кнопки животных
const animalBtns = document.querySelectorAll('.animal-btn');
const modals = document.querySelectorAll('.modal');
const modalCloses = document.querySelectorAll('.modal-close');

// Кошки
document.querySelector('[data-animal="cats"]').addEventListener('click', () => {
    document.getElementById('modal-cats').classList.add('active');
});

// Собаки
document.querySelector('[data-animal="dogs"]').addEventListener('click', () => {
    document.getElementById('modal-dogs').classList.add('active');
});

// Грызуны
document.querySelector('[data-animal="rodents"]').addEventListener('click', () => {
    document.getElementById('modal-rodents').classList.add('active');
});

// Кнопка "Записаться" (все)
const bookBtns = document.querySelectorAll('.book-btn');
bookBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('modal-book').classList.add('active');
    });
});

// Закрытие модалок по крестику
modalCloses.forEach(close => {
    close.addEventListener('click', () => {
        modals.forEach(modal => modal.classList.remove('active'));
    });
});

// Закрытие модалок по клику вне контента
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// ФОРМА ЗАПИСИ - выбор кнопок
const selectBtns = document.querySelectorAll('.select-btn');

selectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Находим родительскую группу
        const group = btn.closest('.form-group');
        
        // Убираем active со всех кнопок в группе
        group.querySelectorAll('.select-btn').forEach(b => b.classList.remove('active'));
        
        // Добавляем active нажатой
        btn.classList.add('active');
    });
});

// Отправка формы
const form = document.querySelector('.modal-form form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Здесь можно добавить отправку данных на сервер
    alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
    
    // Очищаем форму и закрываем
    form.reset();
    selectBtns.forEach(btn => btn.classList.remove('active'));
    document.getElementById('modal-book').classList.remove('active');
});

// HOVER эффекты для кнопок (дополнительно к CSS)
const allBtns = document.querySelectorAll('.animal-btn, .tab-btn, .service-tab, .book-btn');

allBtns.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Инициализация - показываем первый слайд и первую карточку
showSlide(0);