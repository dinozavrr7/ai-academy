// Функционал чата поддержки
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendButton = document.getElementById('sendButton');

// Автоответы поддержки
const autoResponses = {
    'привет': 'Здравствуйте! Рады вас видеть. Чем могу помочь?',
    'курс': 'У нас есть множество курсов по работе с нейросетями. Посетите раздел "Каталог" для выбора подходящего курса.',
    'цена': 'Цены на курсы варьируются от 1990 до 4990 рублей. Подробности можно узнать в каталоге.',
    'помощь': 'Я здесь, чтобы помочь! Задайте ваш вопрос, и я постараюсь ответить.',
    'регистрация': 'Для регистрации нажмите кнопку "Начать курс" на странице выбранного курса.',
    'default': 'Спасибо за ваш вопрос! Наш специалист свяжется с вами в ближайшее время.'
};

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'support-message'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = isUser ? '👤' : '👨‍💼';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const author = document.createElement('div');
    author.className = 'message-author';
    author.textContent = isUser ? 'Вы' : 'Поддержка AI Academy';
    
    const messageText = document.createElement('div');
    messageText.className = 'message-text';
    messageText.textContent = text;
    
    const time = document.createElement('div');
    time.className = 'message-time';
    const now = new Date();
    time.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    content.appendChild(author);
    content.appendChild(messageText);
    content.appendChild(time);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAutoResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(autoResponses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return autoResponses.default;
}

function sendMessage() {
    const message = chatInput.value.trim();
    
    if (message === '') return;
    
    // Добавляем сообщение пользователя
    addMessage(message, true);
    chatInput.value = '';
    
    // Имитация задержки ответа поддержки
    setTimeout(() => {
        const response = getAutoResponse(message);
        addMessage(response, false);
    }, 1000);
}

// Обработчики событий
sendButton.addEventListener('click', sendMessage);

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
