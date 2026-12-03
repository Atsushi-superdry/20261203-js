const hoverArea = document.querySelector('.hover-container');

if (hoverArea) {
    const animated = hoverArea.querySelector('.hover-gif');
    const image = hoverArea.querySelector('.hover-img');

    // マウスが乗ったときの挙動
    hoverArea.addEventListener('mouseenter', () => {
        image.style.display = 'none';
        animated.style.display = 'block';
        // GIF を先頭から再生したように見せるため、src を再読み込みする
        const currentSrc = animated.src;
        animated.src = '';
        animated.src = currentSrc;
    });

    // マウスがはずれたときの挙動
    hoverArea.addEventListener('mouseleave', () => {
        animated.style.display = 'none';
        image.style.display = 'block';
    });
}
