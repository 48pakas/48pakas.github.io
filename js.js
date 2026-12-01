const botonTema = document.querySelector('.tema');

botonTema.addEventListener('click', () => {
    document.body.classList.toggle('claro');
});

const elementosTecnologia = document.querySelectorAll('.tarjetas-habilidades li');

elementosTecnologia.forEach((elemento) => {
    if (!elemento.querySelector('img')) {
        return;
    }

    elemento.addEventListener('mouseenter', () => {
        const grados = Math.floor(Math.random() * 20) - 10;
        elemento.style.transform = `scale(1.05) rotate(${grados}deg)`;
    });

    elemento.addEventListener('mouseleave', () => {
        elemento.style.transform = 'scale(1) rotate(0deg)';
    });
});