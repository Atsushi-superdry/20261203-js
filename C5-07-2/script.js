const loadAc = () => {
    const loadingElement = document.querySelector('#main');

    loadingElement.classList.add('loading-animation');
}

window.addEventListener('load', loadAc);