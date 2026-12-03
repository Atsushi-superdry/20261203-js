const loadAc = () => {
    const loadingElement = document.querySelector('#loading');



    loadingElement.classList.add('loading-animation');
}

window.addEventListener('load', loadAc);