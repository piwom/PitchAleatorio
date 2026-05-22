# 🚀 Instrucciones de Deploy

## 1. Subir a GitHub

```bash
cd pitch-aleatorio

# Inicializá el repo
git init
git add .
git commit -m "Initial commit: Pitch Aleatorio app"

# Creá el repo en GitHub (desde la web: github.com/new)
# Después conectalo:
git remote add origin https://github.com/TU-USUARIO/pitch-aleatorio.git
git branch -M main
git push -u origin main
```

## 2. Deploy en Vercel

### Opción A: Desde la web (más fácil)

1. Andá a [vercel.com](https://vercel.com)
2. Logueate con tu cuenta de GitHub
3. Click en "Add New Project"
4. Importá tu repo `pitch-aleatorio`
5. Dejá todo por default
6. Click "Deploy"
7. Listo — te da la URL

### Opción B: Desde CLI

```bash
# Instalá Vercel CLI
npm i -g vercel

# Logueate
vercel login

# Deploy
cd pitch-aleatorio
vercel

# Seguí las instrucciones
# Primera vez: conecta con tu GitHub
# Después: deploy automático
```

## 3. Actualizaciones

Cualquier push a `main` redeploya automáticamente:

```bash
git add .
git commit -m "Cambios en el diseño"
git push
```

Vercel detecta el cambio y deploya en 30 segundos.

## 4. Custom domain (opcional)

En el dashboard de Vercel:
1. Settings → Domains
2. Agregá tu dominio
3. Configurá los DNS records que te indica

---

## Estructura final

```
pitch-aleatorio/
├── index.html          # Entrada principal
├── styles.css          # Diseño completo
├── data.js             # Productos, públicos, formatos
├── app.jsx             # Router + tweaks
├── admin-view.jsx      # Vista docente
├── board-view.jsx      # Vista proyector
├── mobile-view.jsx     # Vista alumno
├── slot-machine.jsx    # Animación slot
├── tweaks-panel.jsx    # Panel de config
├── vercel.json         # Config Vercel
├── .gitignore
└── README.md
```

## URLs después del deploy

- **Admin:** `https://tu-app.vercel.app`
- **Board:** `https://tu-app.vercel.app?view=board`
- **Equipo 1:** `https://tu-app.vercel.app?equipo=1`

Los QRs ya tienen las URLs completas incluidas.

---

**¿Problemas?**

1. Verificá que todos los archivos estén en el repo
2. Revisá la consola del navegador (F12)
3. Chequeá los logs de deploy en Vercel

**¿Cambios al contenido?**

Editá `data.js` y pusheá — se actualiza automático.
