# 🚀 Inicio Rápido - Recurso Onboarding Interactivo

## En 3 minutos: Del desarrollo a producción

---

## 1️⃣ Opción Más Rápida: Vercel (RECOMENDADO)

### Paso 1: Conectar a GitHub
```bash
# En tu proyecto local
git init
git add .
git commit -m "Recurso onboarding interactivo"
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-repo.git
git push -u origin main
```

### Paso 2: Desplegar a Vercel
1. Ir a https://vercel.com
2. Click "New Project"
3. Seleccionar tu repositorio
4. Click "Deploy"
5. **Esperar 1-2 minutos** ⏳

### Paso 3: Obtener URL
```
https://tu-proyecto.vercel.app/onboarding
```

**¡LISTO!** Ya está online 🎉

---

## 2️⃣ Desarrollo Local

### Requisitos
- Node.js 18+
- npm o pnpm

### Instalación
```bash
# Instalar dependencias
pnpm install

# Iniciar servidor local
pnpm dev

# Abrir en navegador
# http://localhost:3000/onboarding
```

---

## 3️⃣ Personalizar el Contenido

### Cambiar Nombre Empresa
1. Buscar "TechCorp" en todos los archivos
2. Reemplazar por tu nombre de empresa
3. Guardar y recargar (hot reload automático)

### Cambiar Imágenes
1. Reemplazar archivos en `/public/images/onboarding/`
2. Mantener mismo nombre y formato (JPG)
3. El navegador limpiará caché automáticamente

### Cambiar Video
En `app/onboarding/recursos/page.tsx`:
```tsx
<VideoEmbed
  videoId="YOUR_YOUTUBE_VIDEO_ID"  // ← Cambiar este ID
  title="Tu nuevo título"
/>
```

### Cambiar Colores
En `app/globals.css`, buscar sección `:root` y cambiar:
```css
--primary: oklch(0.4 0.2 264);  /* Azul → TU COLOR */
--secondary: oklch(0.5 0.15 290);  /* Púrpura → TU COLOR */
```

Usa este convertidor: https://oklch.com/

---

## 4️⃣ Compartir con Empleados

### Opción A: Enlace Directo
```
Hola [Nombre],

Bienvenido al equipo. Aquí está tu onboarding interactivo:
https://tu-proyecto.vercel.app/onboarding

Si tienes preguntas, contacta a RRHH.
```

### Opción B: Código QR
Generar QR con: https://qr-server.com

URL: `https://qr-server.com/api/qr?size=200x200&data=https://tu-proyecto.vercel.app/onboarding`

### Opción C: Portal RRHH
Agregar este iframe en tu portal:
```html
<iframe 
  src="https://tu-proyecto.vercel.app/onboarding"
  width="100%" 
  height="100vh"
  title="Onboarding Interactivo"
/>
```

---

## 5️⃣ Verificar Que Todo Funciona

Después de desplegar, comprobar:

✅ Página de inicio carga (`/onboarding`)
✅ Navegación sidebar funciona (desktop)
✅ Navegación hamburger funciona (mobile)
✅ Imágenes se ven correctamente
✅ Video YouTube embebido se reproduce
✅ Links internos navegan correctamente
✅ Links externos abren en pestaña nueva
✅ Responsive en móvil (F12 → Device toolbar)

---

## 6️⃣ Estructura del Proyecto

```
📂 app/onboarding/
  ├── page.tsx              ← Portada
  ├── empresa/page.tsx      ← Empresa
  ├── equipo/page.tsx       ← Equipo
  ├── procesos/page.tsx     ← Procesos
  ├── recursos/page.tsx     ← Recursos + Video
  └── proximos-pasos/page.tsx ← Conclusión

📂 components/onboarding/
  ├── Navigation.tsx        ← Menú
  ├── Breadcrumb.tsx        ← Navegación
  ├── HeroSection.tsx       ← Banner
  ├── TextImageCard.tsx     ← Contenido + imagen
  ├── VideoEmbed.tsx        ← Video YouTube
  ├── LinkGroup.tsx         ← Grupos de links
  └── ... otros componentes

📂 public/images/onboarding/
  ├── hero-portada.jpg
  ├── empresa.jpg
  ├── equipo.jpg
  ├── procesos.jpg
  ├── recursos.jpg
  └── conclusion.jpg
```

---

## 7️⃣ Comandos Útiles

```bash
# Desarrollo local
pnpm dev

# Build para producción
pnpm build

# Iniciar servidor producción
pnpm start

# Chequear tipos TypeScript
pnpm type-check

# Limpiar caché y reinstalar
rm -rf node_modules .next && pnpm install
```

---

## 8️⃣ Secciones Disponibles

| Sección | URL | Contenido |
|---------|-----|----------|
| 🏠 Inicio | `/onboarding` | Bienvenida y resumen |
| 🏢 Empresa | `/onboarding/empresa` | Misión, visión, valores |
| 👥 Equipo | `/onboarding/equipo` | Departamentos y líderes |
| ⚙️ Procesos | `/onboarding/procesos` | Políticas y procedimientos |
| 📚 Recursos | `/onboarding/recursos` | Tech stack, herramientas, video |
| 🚀 Próximos Pasos | `/onboarding/proximos-pasos` | Plan de acción, contactos |

---

## 9️⃣ ¿Problemas Comunes?

### Las imágenes no cargan
```bash
rm -rf .next && pnpm build && pnpm start
```

### El video no aparece
- Verificar que el `videoId` de YouTube es correcto
- Comprobar que el video es público (no privado)

### Estilos rotos en producción
```bash
pnpm build
pnpm start
```

### ¿Necesitas ayuda?
- Ver `README_ONBOARDING.md` (completo)
- Ver `DEPLOYMENT.md` (deployment detallado)
- Ver `GUIA_DISTRIBUCION.md` (distribución)

---

## 🔟 Checklist Final Antes de Publicar

- [ ] Cambiar "TechCorp" por tu empresa
- [ ] Reemplazar imágenes (si lo deseas)
- [ ] Cambiar video YouTube (si lo deseas)
- [ ] Verificar links y contactos
- [ ] Probar en mobile (F12)
- [ ] Desplegar a Vercel
- [ ] Testar URL pública
- [ ] Generar QR
- [ ] Compartir con equipo RRHH

---

## 📊 URLs de Referencia Completas

```
https://tu-proyecto.vercel.app/onboarding              (Inicio)
https://tu-proyecto.vercel.app/onboarding/empresa      (Empresa)
https://tu-proyecto.vercel.app/onboarding/equipo       (Equipo)
https://tu-proyecto.vercel.app/onboarding/procesos     (Procesos)
https://tu-proyecto.vercel.app/onboarding/recursos     (Recursos)
https://tu-proyecto.vercel.app/onboarding/proximos-pasos (Próximos Pasos)
```

---

## 💡 Pro Tips

✨ **Tips para maximizar:**
1. **Verificar en móvil** - Muchos empleados accederán desde teléfono
2. **Compartir QR en email** - Más fácil de acceder que copiar URL
3. **Agregar a firma de email** - Que todo nuevo empleado lo vea
4. **Link en portal RRHH** - Integración directa
5. **Recordar actualizar** - Si cambian procesos o equipo

---

## 🎉 ¡Listo!

Tu recurso de onboarding interactivo está completamente funcional y listo para usar.

**Próximo paso:** Comparte la URL con tus empleados nuevos

---

*Última actualización: 2024*
*Preguntas: Ver documentación completa en `README_ONBOARDING.md`*
