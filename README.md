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
4. Ves las combinaciones asignadas (opcional)

### Vista Board (proyector)
1. Desde admin tocás "Ir al board"
2. Mostrás cada equipo con botones o flechas (← →)
3. Cada equipo ve su combinación proyectada
4. Animación slot cuando cambiás de equipo

**Navegación con teclado:**
- ← → cambiar equipo
- ESC volver al admin

## 🎨 Paletas

4 temas incluidos (se cambian desde el panel Tweaks):
- Default
- Neon
- Retro  
- Aula

## 🔧 Stack

- React 18 (UMD)
- Babel Standalone
- CSS custom properties
- localStorage (todo client-side, sin backend)

## 📝 Contenido

- **32 productos/servicios**
- **26 públicos objetivo**
- **26 formatos audiovisuales**

Todo editable en `data.js`

---

**Producido por Xona · UNDAV · 2026**
