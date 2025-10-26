 import { nanoid } from './node_modules/nanoid/nanoid.js';
 
 const keys = ['A', 'S', 'D', 'F', 'J', 'K', 'L', 'Q', 'W', 'E'];
        

        let currentKeyIndex = 0;
        
        const keyElement = document.getElementById('key');
        const messageElement = document.getElementById('message');
        const progressElement = document.getElementById('progress');
        const newGameBtn = document.getElementById('newGameBtn');
        
        function updateDisplay() {
            if (currentKeyIndex < keys.length) {
                keyElement.textContent = keys[currentKeyIndex];
                progressElement.textContent = `Прогрес: ${currentKeyIndex} / ${keys.length}`;
            }
        }
        
        function startNewGame() {
            currentKeyIndex = 0;
            updateDisplay();
            messageElement.textContent = 'Натисни клавішу на клавіатурі:';
            
            new PNotify({
                title: 'Нова гра!',
                text: 'Гра почалася! Удачі!',
                type: 'info',
                delay: 2000,
                styling: 'brighttheme'
            });
        }
        
        document.addEventListener('keydown', function(event) {
            if (currentKeyIndex >= keys.length) {
                return;
            }
            
            const pressedKey = event.key.toUpperCase();
            const expectedKey = keys[currentKeyIndex];
            
            if (pressedKey === expectedKey) {
                currentKeyIndex++;
                
                if (currentKeyIndex < keys.length) {
                    updateDisplay();
                    
                    new PNotify({
                        title: 'Правильно! ✓',
                        text: `Чудова робота! Наступна клавіша: ${keys[currentKeyIndex]}`,
                        type: 'success',
                        delay: 1500,
                        styling: 'brighttheme'
                    });
                } else {
                    keyElement.textContent = '🎉';
                    messageElement.textContent = 'Вітаємо! Ви виграли!';
                    progressElement.textContent = `Прогрес: ${keys.length} / ${keys.length}`;
                    
                    new PNotify({
                        title: 'Перемога! 🏆',
                        text: 'Ви успішно натиснули всі клавіші!',
                        type: 'success',
                        delay: 3000,
                        styling: 'brighttheme'
                    });
                }
            } else {
                new PNotify({
                    title: 'Помилка! ✗',
                    text: `Неправильна клавіша! Натисніть "${expectedKey}", а не "${pressedKey}"`,
                    type: 'error',
                    delay: 2000,
                    styling: 'brighttheme'
                });
            }
        });
        
        document.addEventListener('keypress', function(event) {
            event.preventDefault();
        });
        
        newGameBtn.addEventListener('click', startNewGame);
        
        updateDisplay();

 ///////////////////////////////

