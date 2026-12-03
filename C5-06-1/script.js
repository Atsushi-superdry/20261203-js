const loadAc = () => {
    const loadingElement = document.querySelector('#loading');
    setTimeout(() => {
        loadingElement.classList.add('loaded');
    }, 700);
}


window.addEventListener('load', loadAc);