// ======================================================
// CONFIGURACIÓN CENTRAL
// ======================================================

// **1. CLAVE SECRETA:** Debe ser "mis ojos" (con espacio) para la pista de "dos palabras".
const CLAVE_SECRETA = "mis ojos".toLowerCase().trim();
const NUM_FOTOS = 14;
const LOCAL_STORAGE_KEY = 'carta-desbloqueada'; // Clave para guardar el estado del desbloqueo.


// **2. ARRAY DE DESCRIPCIONES DE FOTOS:** (Tus descripciones personalizadas)
const DESCRIPCIONES = [
    "Cena de nuestros 5 añitos 💕",
    "Ese restaurante tenia un sushi increible mi amor, te acuerdas? y el otro de carne estaba medio medio 🥴",
    "Cuando vimos el desfile de día de muertos mi amor, y la hamburguecita ufff 👌",
    "Super guapos en la fiesta de tú tía mi amor 🤍",
    "Que vestido, que cuerpo, que ojos, que sonrrisa que mujerooon 🥰",
    "Despues de hacerme berrinche jeje 💕",
    "Antes de hacerme berrinche jajaja te amo hermosa ❤️",
    "En el barrio chino, que increible día y que increible arroz, y que espantoso pan de frijol 😫",
    "Una de las mejores fotitos que tenemos juntitos 🥹",
    "Cuando fuimos a la mexicana por un sushito y un buen churrito jiji, increible foto tambien ❤️🥰",
    "Cuando tus papis me festejaron mi cumple, me enamore de la mujer mas hermosa y de su familia tan linda ❤️",
    "Bien entuzados en la fiesta de la bebé Moni jiji 🔥",
    "El ramen una calificación de 0/10, mi mujer una calificación de ∞/10 jiji nada se te compara mi vida 💕💕💕",
    "El té verde sabia a agua estancada 😭"
];

// ----------------------------------------------------------------------
// **3. HISTORIAL DE CARTAS:** ¡Aquí se almacenarán todas las cartas!
// Esta es la versión con la NUEVA carta (Índice 0) y la carta anterior (Índice 1).
const HISTORIAL_CARTAS = [
    // ----------------------------------------------------------------------
    // [NUEVA CARTA - Índice 0] - CARTA DE 60 DÍAS (La que incluye el mensaje de la música)
    { 
        titulo: "Cartita #2 🤍", 
        fecha: "30/10/2025", // Ajusta esta fecha
        contenido: `
Mi flaca 🥹...
            
¡Felices 5 años y 2 meses! Gracias mi vida por todo te mereces esto y mis cosas mas mi vida, todos los días le pido a díos que me de las fuerzas y la sabiduria para algun día darte todo mi amor 🥹🤍.
            
Disfruta tú canción mi amor 🥹❤️. La elegí pensando en esos ojos preciosisimos. Que cada nota te recuerde cuánto te amo y cuanto me fascinan esos ojos 👸🏻❤️❤️❤️.
            
Con todo mi amor 💕💕💕
            
Jorge Raúl (tu príncipe jsjs 🤴🏻🤍)
        ` 
    }, 
    // ----------------------------------------------------------------------
    // [CARTA ANTERIOR - Índice 1] - CARTA DE 30 DÍAS
    { 
        titulo: "🤍Cartita #1🤍", 
        fecha: "30/Septiembre/2025", // Ajusta esta fecha
        contenido: `
Mi amor, Mi vida, Mi cielo, Mi pingui baby 🥹❤️...
            
Jamas te sientas solita mi niña, que tú tienes a tu novio que te ama con todo su corazoncito. Sí, mami, aunque eres una mujer complicada y enojoncita, un poquito explosiva y a veces sin motivos, jeje. Una mujer preciosa que parece una niñita haciendo berrinchitos, que está enojada o sonriendo de repente y que se siente por todo o por nada. ¡De esa mujer preciosa me enamoré! Y a esa mujer hermosa siempre cuidaré. La amo y la amaré por el resto de mi vida. Me importas mucho para perderte, mi amor, sé que no soy perfecto, pero realmente me estoy esforzando para ser esa persona que te mereces. ¡Y es que quiero que seas tú y solamente tú! 💕 La verdad es que tus ojos me vuelven loco.

❤️ Gracias por cada risa, cada abrazo y cada momento hermoso. Eres eso que cuando nací no necesitaba, pero ahora no puedo seguir viviendo sin ti. ❤️
            
Con todo mi amor 💕💕💕
            
Jorge Raúl (tu príncipe 🤴🏻🤍)
        ` 
    },
];


// ======================================================
// LÓGICA DE FUNCIONES Y ALMACENAMIENTO (localStorage)
// ======================================================

// Función principal para mostrar el contenido si ya está desbloqueado
function mostrarContenidoDesbloqueado() {
    // 1. Esconde el formulario de contraseña
    document.getElementById('desbloqueo').style.display = 'none';
    
    // 2. Muestra el contenedor del historial
    const contenedorCarta = document.getElementById('carta-contenido');
    contenedorCarta.classList.remove('oculto');
    contenedorCarta.innerHTML = ''; // Limpia el contenido

    let historialHTML = '<h3>Historial de Cartas de Amor 💌</h3>';
    
    // Construye el historial de cartas
    HISTORIAL_CARTAS.forEach((carta, index) => {
        // La carta más reciente (índice 0) estará abierta por defecto
        const estaAbierta = index === 0 ? ' abierta' : '';
        const icono = index === 0 ? '✨' : '✉️';
        
        historialHTML += `
            <div class="sobre-carta">
                <h4 class="titulo-carta${estaAbierta}" onclick="toggleCarta(this)">
                    ${icono} ${carta.titulo} (${carta.fecha})
                </h4>
                <div class="cuerpo-carta${estaAbierta}">
                    ${carta.contenido.replace(/\n/g, '<br>')}
                </div>
            </div>
        `;
    });
    
    contenedorCarta.innerHTML = historialHTML;
}

// Función para abrir/cerrar cartas individuales en el historial (necesita estilos en CSS)
function toggleCarta(elemento) {
    elemento.classList.toggle('abierta');
    const cuerpo = elemento.nextElementSibling;
    if (cuerpo.style.maxHeight) {
        cuerpo.style.maxHeight = null;
    } else {
        // ScrollHeight es el alto total del contenido, asegurando que se muestre todo.
        cuerpo.style.maxHeight = cuerpo.scrollHeight + "px"; 
    }
}

// 1. Lógica de Desbloqueo (MODIFICADA para guardar el estado)
function intentarDesbloquear() {
    const input = document.getElementById('contrasena');
    const mensajeError = document.getElementById('mensaje-error');
    const respuesta = input.value.toLowerCase().trim();

    if (respuesta === CLAVE_SECRETA) {
        // Desbloqueo exitoso: Guarda el estado y muestra el contenido.
        localStorage.setItem(LOCAL_STORAGE_KEY, 'true');
        mostrarContenidoDesbloqueado();
        mensajeError.textContent = '¡Desbloqueo exitoso! Se ha guardado tu acceso para futuras visitas.';
        mensajeError.style.color = 'green';
    } else {
        // Respuesta incorrecta
        mensajeError.textContent = 'Respuesta incorrecta. ¡Pista: Es algo que me hipnotiza y pone loquito en todos los sentidos! 😉';
        mensajeError.style.color = 'red';
        input.value = '';
    }
}


// 2. Lógica para Generar la Galería (Usa el array DESCRIPCIONES)
function generarGaleria() {
    const contenedor = document.getElementById('contenedor-fotos');
    let contenidoHTML = '';

    for (let i = 1; i <= NUM_FOTOS; i++) {
        const descripcion = DESCRIPCIONES[i - 1] || `Recuerdo #${i}`;
        
        contenidoHTML += `
            <div class="recuerdo">
                <img src="fotos/${i}.jpg" alt="${descripcion}">
                <p>${descripcion}</p>
            </div>
        `;
    }

    contenedor.innerHTML = contenidoHTML;
}


// 3. Lógica para la Música (Control del Botón)
const musica = document.getElementById('musicaFondo');
const toggleBoton = document.getElementById('toggleMusica');

function toggleMusica() {
    if (musica.paused) {
        musica.play().catch(() => {
             console.error("Autoplay bloqueado");
        });
        toggleBoton.textContent = 'Pausar Música';
        toggleBoton.classList.remove('paused');
    } else {
        musica.pause();
        toggleBoton.textContent = 'Tocar Música';
        toggleBoton.classList.add('paused');
    }
}

// Asignar el evento al botón de música
if (toggleBoton) {
    toggleBoton.addEventListener('click', toggleMusica);
}


// ======================================================
// INICIALIZACIÓN (al cargar la página)
// ======================================================

window.onload = function() {
    generarGaleria();
    
    // 1. Verificar si ya está desbloqueado
    const isUnlocked = localStorage.getItem(LOCAL_STORAGE_KEY) === 'true';
    if (isUnlocked) {
        mostrarContenidoDesbloqueado();
    }
    
    // 2. Intentar reproducir la música (y manejar el bloqueo de Autoplay)
    if (musica && toggleBoton) {
        musica.play().catch(() => {
            musica.pause();
            toggleBoton.textContent = 'Tocar Música';
            toggleBoton.classList.add('paused');
        });
    }
};