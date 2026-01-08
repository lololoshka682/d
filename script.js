// Основные элементы DOM
const card = document.querySelector('.card');
const cardFront = document.querySelector('.card-front');
const cardInner = document.querySelector('.card-inner');
const messageArea = document.getElementById('messageArea');
const placeholder = document.getElementById('placeholder');
const userNameInput = document.getElementById('userName');
const generateSignatureBtn = document.getElementById('generateSignature');
const signatureDisplay = document.getElementById('signatureDisplay');
const sendButton = document.getElementById('sendButton');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.querySelector('.close-modal');

// Аудио элементы
const openSound = document.getElementById('openSound');
const sendSound = document.getElementById('sendSound');

// ============================================
// МОМЕНТ ДЛЯ ВСТАВКИ ЗВУКОВ:
// Здесь можно заменить URL звуковых файлов на локальные
// ============================================
// openSound.src = 'ваш-звук-открытия.mp3';
// sendSound.src = 'ваш-звук-отправки.mp3';
// ============================================

// Инициализация снежинок
function initSnowflakes() {
    const snowflakesContainer = document.querySelector('.snowflakes');
    const snowflakeCount = 25;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        const size = Math.random() * 4 + 2;
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        
        snowflake.style.left = `${Math.random() * 100}vw`;
        snowflake.style.top = `${Math.random() * -100}px`;
        
        const duration = Math.random() * 5 + 5;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${Math.random() * 5}s`;
        
        snowflake.style.opacity = Math.random() * 0.7 + 0.3;
        
        snowflakesContainer.appendChild(snowflake);
    }
}

// Открытие открытки
cardFront.addEventListener('click', () => {
    card.classList.add('open');
    setTimeout(() => {
        cardInner.classList.add('active');
        cardInner.classList.remove('hidden');
    }, 500);
    
    // Воспроизведение звука открытия
    openSound.currentTime = 0;
    openSound.play().catch(e => console.log("Звук открытия не воспроизведен"));
});

// Управление текстом письма
messageArea.addEventListener('input', () => {
    if (messageArea.textContent.trim() === '') {
        placeholder.classList.remove('hidden');
    } else {
        placeholder.classList.add('hidden');
    }
});

messageArea.addEventListener('focus', () => {
    placeholder.classList.add('hidden');
});

messageArea.addEventListener('blur', () => {
    if (messageArea.textContent.trim() === '') {
        placeholder.classList.remove('hidden');
    }
});

// Генерация подписи
generateSignatureBtn.addEventListener('click', () => {
    const userName = userNameInput.value.trim();
    if (userName) {
        const today = new Date();
        const dateStr = today.toLocaleDateString('ru-RU');
        
        signatureDisplay.innerHTML = `
            <div>С уважением,</div>
            <div style="font-size: 1.8rem; margin-top: 5px;">${userName}</div>
            <div style="font-size: 0.9rem; margin-top: 5px; color: #7f8c8d;">${dateStr}</div>
        `;
    } else {
        alert('Пожалуйста, введите ваше имя!');
        userNameInput.focus();
    }
});

// Отправка открытки Деду Морозу
sendButton.addEventListener('click', () => {
    // Воспроизведение звука отправки
    sendSound.currentTime = 0;
    sendSound.play().catch(e => console.log("Звук отправки не воспроизведен"));
    
    // Показываем модальное окно
    successModal.classList.remove('hidden');
});

// Закрытие модального окна
closeModalBtn.addEventListener('click', () => {
    successModal.classList.add('hidden');
});

// Закрытие модального окна при клике вне его
window.addEventListener('click', (event) => {
    if (event.target === successModal) {
        successModal.classList.add('hidden');
    }
});

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    initSnowflakes();
    console.log('Новогодняя открытка загружена!');
});