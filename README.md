# Pitch Aleatorio

App para dinámica de pitch en vivo con combinaciones aleatorias.

## 🎯 Para qué es

Herramienta para clase donde cada equipo recibe:
- 1 producto/servicio random
- 1 público objetivo random  
- 1 formato audiovisual random

Tienen que armar un pitch que justifique esa combinación.

## 🚀 Deploy en Vercel

1. Subí el repo a GitHub
2. Conectalo con Vercel
3. Deploy automático

## 💻 Desarrollo local

```bash
# Cloná el repo
git clone [tu-repo]

# Abrí index.html en el navegador
# No necesita build ni dependencias
```

## 📱 Cómo se usa

### Vista Admin (profe)
1. Abrís la app en tu compu
2. Elegís cantidad de equipos (1-8)
3. Tocás "Generar equipos"
4. Se crean QRs únicos por equipo
5. Los proyectás o compartís por WhatsApp

### Vista Móvil (alumnos)
1. Escanean su QR
2. Ven su combinación de 3 items
3. Pueden cambiar **1 opción** (sin vuelta atrás)
4. Leen la consigna completa

### Vista Board (proyector)
1. Desde admin tocás "Ir al board"
2. Mostrás equipos en el orden que quieras
3. Toggle QR ⇄ Combinación
4. Navegación con teclado: ← → cambiar equipo, ESPACIO toggle, ESC salir

## 🎨 Paletas

4 temas incluidos (se cambian desde el panel Tweaks):
- Default
- Neon
- Retro  
- Aula

## 🔧 Stack

- React 18 (UMD)
- Babel Standalone
- QRCode.js
- CSS custom properties
- localStorage (todo client-side, sin backend)

## 📝 Contenido

- **32 productos/servicios**
- **26 públicos objetivo**
- **26 formatos audiovisuales**

Todo editable en `data.js`

---

**Producido por Xona · UNDAV · 2026**
