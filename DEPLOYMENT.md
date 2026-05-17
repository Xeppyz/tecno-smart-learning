# Guía de Despliegue a Vercel

## Despliegue Rápido en 3 Pasos

### Paso 1: Conectar a GitHub
1. Pushear el código a un repositorio GitHub
```bash
git init
git add .
git commit -m "Recurso onboarding interactivo"
git branch -M main
git remote add origin https://github.com/tu-usuario/onboarding.git
git push -u origin main
```

### Paso 2: Conectar a Vercel
1. Ir a https://vercel.com
2. Hacer click en "New Project"
3. Seleccionar el repositorio de GitHub
4. Vercel detectará automáticamente Next.js
5. Click en "Deploy"

**Esperar 1-2 minutos para el despliegue inicial**

### Paso 3: Obtener URL Pública
```
https://tu-proyecto.vercel.app/onboarding
```

---

## URL Personalizado (Dominio Custom)

1. En Vercel Dashboard → Settings → Domains
2. Agregar dominio personalizado
3. Seguir instrucciones DNS de tu registrador
4. Esperar 24-48h para propagación

**Ejemplo:**
```
https://onboarding.miempresa.com/onboarding
```

---

## Generar QR para Distribución

### Opción 1: QR.io
1. Ir a https://qr-server.com
2. Pegar URL
3. Descargar imagen PNG

### Opción 2: Desde Node.js
```bash
npm install qrcode
node -e "require('qrcode').toFile('onboarding-qr.png', 'https://tu-proyecto.vercel.app/onboarding')"
```

### Opción 3: Chrome DevTools
1. Abrir DevTools (F12)
2. Console
3. Ejecutar:
```javascript
const canvas = await QRCode.toCanvas('https://tu-proyecto.vercel.app/onboarding');
canvas.toBlob(blob => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'onboarding-qr.png';
  a.click();
});
```

---

## Variables de Entorno (Opcional)

Si necesitas agregar variables de entorno, crear archivo `.env.local`:

```env
# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# API Endpoints
NEXT_PUBLIC_API_URL=https://api.miempresa.com

# Feature Flags
NEXT_PUBLIC_ENABLE_FEEDBACK=true
```

**Configurar en Vercel:**
1. Project → Settings → Environment Variables
2. Agregar variables
3. Auto-redeploy al guardar

---

## Actualizaciones Automáticas

Cada push a `main` automáticamente:
1. Ejecuta tests (si existen)
2. Construye el proyecto
3. Despliega a Vercel
4. Genera preview URL

**Desactivar auto-deploy:**
- Settings → Git → Auto-deploy: Off

---

## Monitoreo Post-Despliegue

### Vercel Analytics
```
Dashboard → Analytics
- Page Load Performance
- Web Vitals (LCP, FID, CLS)
- Traffic geografía
```

### Google Analytics (Opcional)
1. Crear cuenta en Google Analytics
2. Agregar `NEXT_PUBLIC_GA_ID` a env vars
3. Dashboard → Analytics → Real-time

---

## Rollback a Versión Anterior

Si algo sale mal:
1. Vercel → Deployments
2. Buscar el deployment anterior
3. Click en los 3 puntos → "Promote to Production"
4. Listo, vuelves a versión anterior en 1 click

---

## Logs en Producción

Ver logs de error:
```bash
vercel logs --prod
```

O desde dashboard:
- Vercel → Project → Deployments → Click deployment → Function Logs

---

## Mejores Prácticas

✅ **Hacer:**
- Pushear cambios pequeños y frecuentes
- Usar branch `main` como stable
- Crear branches para features grandes
- Testear localmente antes de push
- Usar message commits descriptivos

❌ **No hacer:**
- Pushear secretos/keys a GitHub
- Deployar sin testear
- Cambiar variables de prod sin backup
- Limpiar database en producción sin cuidado

---

## Soporte

**Vercel Help:**
- https://vercel.com/support
- https://vercel.com/docs

**Next.js Docs:**
- https://nextjs.org/docs

---

## Verificar Funcionamiento

Después del deploy, comprobar:

✅ Landing page carga (`/onboarding`)
✅ Navegación funciona (sidebar + links)
✅ Imágenes se cargan
✅ Video embebido funciona
✅ Links internos y externos funcionan
✅ Responsive en mobile (F12 → Device toolbar)
✅ Breadcrumbs navegables
✅ Footer visible con info corporativa

---

## Conclusión

¡Tu recurso de onboarding está online y listo para compartir!

**Compartir con empleados:**
```
Hola [Nombre],

Bienvenido al equipo. Aquí está tu guía interactiva de onboarding:

🔗 URL: https://tu-proyecto.vercel.app/onboarding

📱 También disponible en móvil

Si tienes preguntas, contacta a RRHH:
rrhh@miempresa.com
```
