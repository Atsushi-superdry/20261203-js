const loadingElement = document.getElementById('loading');

let progress = 0;


const intervalId = setInterval(() => {
    progress++;
    loadingElement.textContent = progress + '%';

    if(progress >= 100) {
        clearInterval(intervalId);

        loadingElement.classList.add('fade-out');
    }
}, 18);