document.addEventListener('DOMContentLoaded', () => {
    const elementos = document.querySelectorAll('.botao-link, .icone-rede');
    
    // Animação de entrada escalonada
    elementos.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(15px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 300 + (index * 100));
    });

    // Feedback visual ao tocar (pra mobile)
    elementos.forEach(el => {
        el.addEventListener('touchstart', () => {
            el.style.transform = 'scale(0.98)';
        }, { passive: true });
        
        el.addEventListener('touchend', () => {
            el.style.transform = 'scale(1)';
        }, { passive: true });
    });
});
