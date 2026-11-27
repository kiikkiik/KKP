document.addEventListener('DOMContentLoaded', () => {
    
    const analyzeBtn = document.getElementById('analyze-btn');
    const textInput = document.querySelector('.text-input');
    const errorMsg = document.querySelector('.error-message');
    const resultsSection = document.getElementById('results-section');
    const loadingSection = document.getElementById('loading-section');
    const wordCountDisplay = document.getElementById('word-count');
    const fileInfo = document.getElementById('file-info');
    const fileNameDisplay = document.getElementById('file-name');

    // Элементы для загрузки файла
    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('file-input');

    // Тестовые данные (как будто их прислал сервер)
    const mockData = {
        level: 'B1',
        levelName: 'Intermediate',
        levelDescription: 'The text demonstrates intermediate lexical structures.',
        complexity: { a1a2: 78, b1b2: 16, c1c2: 6 },
        complexWords: ['sustainable', 'controversial', 'implementation', 'predominantly']
    };

    // Функция подсчёта слов
    function updateWordCount() {
        const text = textInput.value.trim();
        const count = text.length === 0 ? 0 : text.split(/\s+/).length;
        wordCountDisplay.textContent = count;
    }

    // Слушатель изменения текста для счётчика слов
    textInput.addEventListener('input', updateWordCount);

    // Функция отрисовки результатов
    function renderResults(data) {
        resultsSection.style.display = 'block';

        document.getElementById('level-badge').textContent = data.level;
        document.getElementById('level-name').textContent = data.levelName;
        document.getElementById('level-description').textContent = data.levelDescription;

        document.getElementById('bar-a1a2').style.width = data.complexity.a1a2 + '%';
        document.getElementById('percent-a1a2').textContent = data.complexity.a1a2 + '%';

        document.getElementById('bar-b1b2').style.width = data.complexity.b1b2 + '%';
        document.getElementById('percent-b1b2').textContent = data.complexity.b1b2 + '%';

        document.getElementById('bar-c1c2').style.width = data.complexity.c1c2 + '%';
        document.getElementById('percent-c1c2').textContent = data.complexity.c1c2 + '%';

        const tagsContainer = document.getElementById('complex-words');
        tagsContainer.innerHTML = '';
        data.complexWords.forEach(word => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = word;
            tagsContainer.appendChild(tag);
        });

        // Прокрутка к результатам
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Функция показа ошибки
    function showError(message) {
        errorMsg.textContent = message;
        errorMsg.style.display = 'block';
    }

    // Функция сброса ошибки
    function clearError() {
        errorMsg.textContent = '';
        errorMsg.style.display = 'none';
    }

    // Обработчик клика по кнопке анализа
    analyzeBtn.addEventListener('click', () => {
        const text = textInput.value.trim();

        // Сбрасываем ошибку и скрываем результаты
        clearError();
        resultsSection.style.display = 'none';

        // Проверка: пустое ли поле
        if (text.length === 0) {
            showError('Please, enter text for analysis.');
            return;
        }

        // Проверка: хватает ли слов
        const wordCount = text.split(/\s+/).length;
        if (wordCount < 50) {
            showError(`Text is too short. Please enter at least 50 words (current: ${wordCount}).`);
            return;
        }

        // Показываем индикатор загрузки и блокируем кнопку
        loadingSection.style.display = 'block';
        analyzeBtn.disabled = true;
        analyzeBtn.textContent = 'Analyzing...';

        // Имитация задержки анализа (1.5 секунды)
        setTimeout(() => {
            // Скрываем индикатор загрузки
            loadingSection.style.display = 'none';
            analyzeBtn.disabled = false;
            analyzeBtn.textContent = 'Analyze Text';

            // Отрисовываем результаты
            renderResults(mockData);
        }, 1500);
    });

    // === ЛОГИКА ЗАГРУЗКИ ФАЙЛА ===
    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        
        if (file) {
            // Проверка типа файла
            if (!file.name.endsWith('.txt')) {
                showError('Please select a .txt file only.');
                return;
            }

            // Проверка размера файла (не более 5 МБ)
            if (file.size > 5 * 1024 * 1024) {
                showError('File is too large. Maximum size is 5 MB.');
                return;
            }

            const reader = new FileReader();
            
            reader.onload = (e) => {
                textInput.value = e.target.result;
                updateWordCount();
                clearError();
                
                // Показываем имя файла
                fileNameDisplay.textContent = file.name;
                fileInfo.style.display = 'block';
            };
            
            reader.onerror = () => {
                showError('Error reading file. Please try again.');
            };
            
            reader.readAsText(file);
        }
    });
    // === КОНЕЦ ЛОГИКИ ЗАГРУЗКИ ФАЙЛА ===
});