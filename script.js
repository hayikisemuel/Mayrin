const gato = document.getElementById('gato');
const globo = document.getElementById('globo');

let contadorClics = 0;
let temporizadorClics;

gato.addEventListener('click', () => {
    contadorClics++;

    // Si hace doble clic rápidamente (dentro de 600ms)
    if (contadorClics === 2) {
        clearTimeout(temporizadorClics);
        
        // Mensaje de advertencia
        globo.textContent = '¡Mayrin, deja de picarle al gato! 😾';
        gato.textContent = '😾'; 
        globo.style.display = 'block';
        
        // Aumentamos a 4000ms (4 segundos) para que dure más
        setTimeout(() => {
            gato.textContent = '🐱';
            gato.style.transform = 'scale(1)';
            globo.style.display = 'none';
            globo.textContent = '¡Hola Mayrin! 👋'; 
            contadorClics = 0;
        }, 4000); 
        
    } else {
        // Clic normal
        gato.textContent = '😺';
        gato.style.transform = 'scale(1.1)';
        globo.textContent = '¡Hola Mayrin! 👋';
        globo.style.display = 'block';

        // El clic normal también dura un poco más (2.5 segundos)
        temporizadorClics = setTimeout(() => {
            gato.textContent = '🐱';
            gato.style.transform = 'scale(1)';
            globo.style.display = 'none';
            contadorClics = 0;
        }, 2500);
    }
});