// Pitch Aleatorio — data
window.PRODUCTOS = [
  "Helado vegano", "Peluca inteligente con WiFi", "Aplicación para encontrar baños públicos",
  "Servicio de alquiler de plantas", "Protector solar en aerosol", "Curso online de cocina medieval",
  "Antifaz para siestas exprés", "Ropa hecha con materiales reciclados", "Pelotas para terapia antiestrés",
  "Kit para armar tu propia bici", "Cerveza artesanal sin alcohol", "Perfume con feromonas",
  "Lámpara que cambia con el estado de ánimo", "Juguetes didácticos para adultos", "Botella que filtra agua contaminada",
  "Club de lectura por WhatsApp", "Servicio de traducción en tiempo real", "Almohada que canta canciones de cuna",
  "Espejo que da consejos", "Mochila con panel solar", "Curso para hablar en público disfrazado",
  "Ceremonias de casamiento para solteros", "Gym para mascotas", "Ropa interior biodegradable",
  "Detector de emociones por voz", "Pastillas para soñar lo que quieras", "Manual de supervivencia urbana",
  "Collar para hablar con perros", "Aplicación de citas para gente que odia las citas", "Clases de cocina para robots",
  "Cápsulas para plantar árboles desde drones", "Campaña para eliminar los lunes"
];

window.PUBLICOS = [
  "Niños de 6 a 9 años", "Adultos mayores que viven solos", "Millennials sin tiempo",
  "Madres primerizas", "Estudiantes universitarios estresados", "Influencers de moda",
  "Gamers hardcore", "Personas que viajan en bici", "Gente que odia las redes sociales",
  "Comunidad LGBTIQ+", "Personas con fobia a hablar en público", "Personas que trabajan desde casa",
  "Docentes con más de 20 años de experiencia", "Adolescentes que no sueltan el celular",
  "Vecinos de un barrio en conflicto", "Personas que recién se mudan", "Jubilados tecnológicos",
  "Músicos frustrados", "Amas de casa que buscan independencia", "Fans de teorías conspirativas",
  "Gente que vive en zonas rurales", "Usuarios de transporte público", "Personas que viven con sus suegros",
  "Primeros votantes", "Veganos extremos", "Personas que creen en lo paranormal"
];

window.FORMATOS = [
  "Reel de Instagram (máx 30 segundos)", "Spot de TV clásico", "Corto estilo TikTok (vertical, rápido, con humor)",
  "Documental falso (mockumentary)", "Video de ASMR", "Video institucional",
  "Videoclip musical", "Tutorial de YouTube", "Entrevista callejera",
  "Miniserie web (por episodios)", "Animación 2D", "Animación stop-motion",
  "Transmisión en vivo (tipo Twitch)", "Video grabado por cámara de seguridad", "Story tipo reality show",
  "Videollamada entre personajes", "Campaña con influencers", "Spot radial (solo audio)",
  "Audiovisual experimental (imágenes abstractas + sonido)", "Video interactivo (elige tu propia aventura)",
  "Trailer de película ficticia", "Parodia o sketch humorístico", "Video para festival de cine",
  "Video 360° o VR", "Cámara oculta", "Noticiero falso"
];

window.CONSIGNA_LINES = [
  "Definir el problema del público objetivo",
  "Explicar qué es y cómo funciona el producto/servicio",
  "Describir el formato audiovisual elegido",
  "Justificar por qué esta combinación funciona"
];

window.CONSIGNA_META = {
  prep: "20 min",
  pitch: "3–5 min",
  swap: "1 cambio por equipo"
};

window.getRandomItem = (array, exclude = []) => {
  const available = array.filter(item => !exclude.includes(item));
  return available[Math.floor(Math.random() * available.length)];
};

window.generateTeamData = () => ({
  producto: window.getRandomItem(window.PRODUCTOS),
  publico: window.getRandomItem(window.PUBLICOS),
  formato: window.getRandomItem(window.FORMATOS),
  swapUsed: false,
  revealed: false,
  timestamp: Date.now()
});
