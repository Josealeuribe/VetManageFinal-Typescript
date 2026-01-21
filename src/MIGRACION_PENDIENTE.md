# Migración de Estructura de Carpetas - Estado Actual

## ✅ Completado

1. **Estructura de carpetas creada**:
   - `/src/features/` con todos los módulos
   - `/src/shared/components/ui/` para componentes Shadcn
   - `/src/shared/styles/` para estilos globales

2. **Archivos movidos y actualizados**:
   - ✅ `/src/App.tsx` - Con imports actualizados
   - ✅ `/src/index.tsx` - Punto de entrada actualizado
   - ✅ `/index.html` - Script actualizado a `/src/index.tsx`
   - ✅ `/src/features/usuarios/pages/Usuarios.tsx` - Movido con imports correctos

3. **Componentes UI de Shadcn** (18 de ~49):
   - ✅ button, input, label, badge, table, dialog
   - ✅ select, switch, avatar, sonner, checkbox, textarea
   - ✅ pagination, card, alert, alert-dialog, dropdown-menu
   - ✅ utils.ts

## 📋 Tareas Pendientes

### 1. Copiar componentes UI restantes (~31 archivos)

Copiar de `/components/ui/` a `/src/shared/components/ui/` (sin cambios de código):

```
accordion.tsx, aspect-ratio.tsx, breadcrumb.tsx, calendar.tsx
carousel.tsx, chart.tsx, collapsible.tsx, command.tsx
context-menu.tsx, drawer.tsx, form.tsx, hover-card.tsx
input-otp.tsx, menubar.tsx, navigation-menu.tsx, popover.tsx
progress.tsx, radio-group.tsx, resizable.tsx, scroll-area.tsx
separator.tsx, sheet.tsx, sidebar.tsx, skeleton.tsx
slider.tsx, tabs.tsx, toggle-group.tsx, toggle.tsx
tooltip.tsx, use-mobile.ts
```

### 2. Mover y actualizar componentes de módulos

Para cada archivo en `/components/`, cambiar todos los imports `'./ui/'` por `'../../../shared/components/ui/'`:

**Archivos a procesar:**
- Bodegas.tsx → `/src/features/bodegas/pages/Bodegas.tsx`
- Clientes.tsx → `/src/features/clientes/pages/Clientes.tsx`
- Compras.tsx → `/src/features/compras/pages/Compras.tsx`
- Dashboard.tsx → `/src/features/dashboard/components/Dashboard.tsx` ⚠️ IMPORTANTE
- Existencias.tsx → `/src/features/existencias/pages/Existencias.tsx`
- Ordenes.tsx → `/src/features/ordenes/pages/Ordenes.tsx`
- PagosAbonos.tsx → `/src/features/pagosAbonos/pages/PagosAbonos.tsx`
- Productos.tsx → `/src/features/productos/pages/Productos.tsx`
- Proveedores.tsx → `/src/features/proveedores/pages/Proveedores.tsx`
- Remisiones.tsx → `/src/features/remisiones/pages/Remisiones.tsx`
- RemisionesCompra.tsx → `/src/features/remisiones/pages/RemisionesCompra.tsx`
- Roles.tsx → `/src/features/roles/pages/Roles.tsx` (✅ Ya actualizado en /components/)
- Traslados.tsx → `/src/features/traslados/pages/Traslados.tsx`
- TrasladosProductos.tsx → (verificar si se usa, probablemente es un helper)

### 3. Dashboard.tsx - IMPORTANTE ⚠️

El Dashboard.tsx es el archivo más crítico. Necesita actualizar TODOS estos imports:

```typescript
// Cambiar de:
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Toaster } from './ui/sonner';
import Clientes from './Clientes';
import Proveedores from './Proveedores';
// ... etc

// A:
import { Button } from '../../../shared/components/ui/button';
import { Input } from '../../../shared/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../../../shared/components/ui/avatar';
import { Toaster } from '../../../shared/components/ui/sonner';
import Clientes from '../../clientes/pages/Clientes';
import Proveedores from '../../proveedores/pages/Proveedores';
import Existencias from '../../existencias/pages/Existencias';
import Compras from '../../compras/pages/Compras';
import RemisionesCompra from '../../remisiones/pages/RemisionesCompra';
import Ordenes from '../../ordenes/pages/Ordenes';
import Remisiones from '../../remisiones/pages/Remisiones';
import PagosAbonos from '../../pagosAbonos/pages/PagosAbonos';
import Usuarios from '../../usuarios/pages/Usuarios';
import Roles from '../../roles/pages/Roles';
import Bodegas from '../../bodegas/pages/Bodegas';
import Traslados from '../../traslados/pages/Traslados';
```

### 4. Mover estilos

Copiar de `/styles/` a `/src/shared/styles/`:
- `globals.css` → `/src/shared/styles/globals.css`

Actualizar import en `/src/index.tsx`:
```typescript
import './shared/styles/globals.css';
```

### 5. Verificar vite.config.ts

Asegurarse que Vite pueda resolver los paths correctamente. El archivo actual debería funcionar sin cambios.

## 🚀 Script de Migración Automática

Puedes usar este script Node.js para automatizar la copia:

```javascript
const fs = require('fs');
const path = require('path');

// Función para actualizar imports
function updateImports(content) {
  return content
    .replace(/from ['"]\.\/ui\//g, "from '../../../shared/components/ui/")
    .replace(/from ['"]\.\//g, (match, offset) => {
      // Determinar si es un import de componente de módulo
      const line = content.slice(Math.max(0, offset - 100), offset + 100);
      if (line.includes('import') && !line.includes('ui')) {
        // Aquí necesitas mapear cada componente manualmente
        return match; // Por ahora mantener igual
      }
      return match;
    });
}

// Copiar componentes UI
const uiComponents = [
  'accordion', 'aspect-ratio', 'breadcrumb', 'calendar',
  // ... agregar todos los demás
];

uiComponents.forEach(comp => {
  const src = `./components/ui/${comp}.tsx`;
  const dest = `./src/shared/components/ui/${comp}.tsx`;
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`✅ Copiado: ${comp}.tsx`);
  }
});

console.log('✅ Migración completada');
```

## 📝 Notas Importantes

1. **No modificar archivos originales** hasta confirmar que la nueva estructura funciona
2. **Probar la aplicación** después de cada grupo de cambios
3. **Los imports de assets (figma:asset)** no necesitan cambios
4. **Dashboard.tsx** debe ir en `components/` no en `pages/` porque no es una página de módulo
5. **TrasladosProductos.tsx** verificar si es necesario moverlo

## ✅ Verificación Final

Después de completar:
1. ✅ Ejecutar `npm run dev`
2. ✅ Verificar que el login funciona
3. ✅ Verificar que el dashboard se muestra
4. ✅ Probar navegación entre módulos
5. ✅ Verificar que todos los imports se resuelven
6. ✅ Confirmar que no hay errores en consola

## 🎯 Siguiente Paso

1. Comenzar por copiar los componentes UI restantes
2. Luego mover Dashboard.tsx (el más importante)
3. Finalmente mover los demás módulos uno por uno
