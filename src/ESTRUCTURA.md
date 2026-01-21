# 📂 Estructura del Proyecto VManage

## 🎯 Arquitectura Profesional

Este proyecto sigue una **arquitectura modular profesional** basada en features (funcionalidades), con separación clara entre componentes compartidos y específicos de cada módulo.

---

## 📁 Estructura de Carpetas

```
vmanage-app/
├── /src/                           # ✅ Código fuente principal
│   ├── main.tsx                    # ✅ Punto de entrada de la aplicación
│   ├── App.tsx                     # ✅ Componente raíz principal
│   │
│   ├── /features/                  # ✅ Módulos por funcionalidad (Feature-based)
│   │   ├── /auth/                  # Autenticación
│   │   │   └── /components/
│   │   │       └── Login.tsx
│   │   │
│   │   ├── /dashboard/             # Dashboard principal
│   │   │   └── /components/
│   │   │       └── Dashboard.tsx
│   │   │
│   │   ├── /clientes/              # Gestión de clientes
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── Clientes.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /proveedores/           # Gestión de proveedores
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── Proveedores.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /existencias/           # Gestión de existencias/inventario
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── Existencias.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /compras/               # Gestión de compras
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── Compras.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /ordenes/               # Gestión de órdenes
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── Ordenes.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /remisiones/            # Gestión de remisiones
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   ├── Remisiones.tsx
│   │   │   │   └── RemisionesCompra.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /pagosAbonos/           # Gestión de pagos y abonos
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── PagosAbonos.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /usuarios/              # Gestión de usuarios (Configuración)
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── Usuarios.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /roles/                 # Gestión de roles (Configuración)
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── Roles.tsx
│   │   │   └── /data/
│   │   │
│   │   ├── /bodegas/               # Gestión de bodegas (Existencias)
│   │   │   ├── /components/
│   │   │   ├── /pages/
│   │   │   │   └── Bodegas.tsx
│   │   │   └── /data/
│   │   │
│   │   └── /traslados/             # Gestión de traslados (Existencias)
│   │       ├── /components/
│   │       ├── /pages/
│   │       │   └── Traslados.tsx
│   │       └── /data/
│   │
│   └── /shared/                    # ✅ Recursos compartidos entre módulos
│       ├── /components/
│       │   └── /ui/                # 🎨 Componentes UI de shadcn (47 archivos)
│       │       ├── accordion.tsx
│       │       ├── alert-dialog.tsx
│       │       ├── alert.tsx
│       │       ├── aspect-ratio.tsx
│       │       ├── avatar.tsx
│       │       ├── badge.tsx
│       │       ├── breadcrumb.tsx
│       │       ├── button.tsx
│       │       ├── calendar.tsx
│       │       ├── card.tsx
│       │       ├── carousel.tsx
│       │       ├── chart.tsx
│       │       ├── checkbox.tsx
│       │       ├── collapsible.tsx
│       │       ├── command.tsx
│       │       ├── context-menu.tsx
│       │       ├── dialog.tsx
│       │       ├── drawer.tsx
│       │       ├── dropdown-menu.tsx
│       │       ├── form.tsx
│       │       ├── hover-card.tsx
│       │       ├── input-otp.tsx
│       │       ├── input.tsx
│       │       ├── label.tsx
│       │       ├── menubar.tsx
│       │       ├── navigation-menu.tsx
│       │       ├── pagination.tsx
│       │       ├── popover.tsx
│       │       ├── progress.tsx
│       │       ├── radio-group.tsx
│       │       ├── resizable.tsx
│       │       ├── scroll-area.tsx
│       │       ├── select.tsx
│       │       ├── separator.tsx
│       │       ├── sheet.tsx
│       │       ├── sidebar.tsx
│       │       ├── skeleton.tsx
│       │       ├── slider.tsx
│       │       ├── sonner.tsx
│       │       ├── switch.tsx
│       │       ├── table.tsx
│       │       ├── tabs.tsx
│       │       ├── textarea.tsx
│       │       ├── toggle-group.tsx
│       │       ├── toggle.tsx
│       │       ├── tooltip.tsx
│       │       ├── use-mobile.ts
│       │       └── utils.ts
│       │
│       └── /styles/
│           └── globals.css         # Estilos globales
│
├── /components/                    # ⚠️ Carpeta legacy (mantener solo /figma/ y /ui/)
│   ├── /figma/                     # 🔒 Protegido - No modificar
│   │   └── ImageWithFallback.tsx
│   └── /ui/                        # 📦 Antigua ubicación de UI (ya no se usa)
│
├── /styles/                        # Estilos antiguos (legacy)
│   └── globals.css
│
├── index.html                      # Archivo HTML principal
├── package.json                    # Dependencias del proyecto
├── tsconfig.json                   # Configuración TypeScript
├── vite.config.ts                  # Configuración Vite
└── ESTRUCTURA.md                   # 📄 Este archivo
```

---

## 🎨 Convenciones de Importación

### ✅ Correcta (Nueva estructura)

```tsx
// En archivos dentro de /src/features/
import { Button } from '../../../shared/components/ui/button';
import { Input } from '../../../shared/components/ui/input';
import { toast } from 'sonner@2.0.3';

// En Dashboard.tsx
import Clientes from '../../clientes/pages/Clientes';
import Proveedores from '../../proveedores/pages/Proveedores';
```

### ❌ Incorrecta (Antigua estructura - No usar)

```tsx
// ❌ NO USAR - Ruta antigua
import { Button } from './components/ui/button';
import { Button } from '../components/ui/button';
```

---

## 🔄 Migración Completada

### ✅ Archivos Migrados:

1. **Dashboard** → `/src/features/dashboard/components/Dashboard.tsx`
2. **Componentes UI (47 archivos)** → `/src/shared/components/ui/`
3. **Main** → `/src/main.tsx`
4. **App** → `/src/App.tsx`
5. **Todos los módulos** → `/src/features/[modulo]/`

### 🗑️ Archivos Eliminados (Obsoletos):

- `/components/Dashboard.tsx` ✅
- `/components/Bodegas.tsx` ✅
- `/components/Clientes.tsx` ✅
- `/components/Compras.tsx` ✅
- `/components/Existencias.tsx` ✅
- `/components/Ordenes.tsx` ✅
- `/components/PagosAbonos.tsx` ✅
- `/components/Productos.tsx` ✅
- `/components/Proveedores.tsx` ✅
- `/components/Remisiones.tsx` ✅
- `/components/RemisionesCompra.tsx` ✅
- `/components/Roles.tsx` ✅
- `/components/Traslados.tsx` ✅
- `/components/TrasladosProductos.tsx` ✅
- `/components/Usuarios.tsx` ✅

---

## 🚀 Módulos del Sistema

### 📊 **Dashboard**
- Vista principal con gráficas y estadísticas
- Sidebar colapsable con navegación
- Sistema de permisos por rol

### 📦 **Existencias**
- Gestión de productos e inventario
- **Bodegas**: Control de almacenes
- **Traslados**: Movimiento entre bodegas (códigos TRD-XXX)

### 🛒 **Compras**
- Gestión de compras
- **Proveedores**: Catálogo de proveedores
- **Remisiones de Compra**: Documentos de recepción

### 📋 **Órdenes**
- Gestión de órdenes de venta
- **Clientes**: Catálogo de clientes
- **Remisiones de Venta**: Documentos de entrega

### 💳 **Pagos y Abonos**
- Registro de pagos y abonos
- Historial de transacciones

### ⚙️ **Configuración**
- **Usuarios**: Gestión de usuarios del sistema
- **Roles**: Configuración de permisos por rol

---

## 🎯 Roles y Permisos

| Rol                  | Acceso                                           | Permisos de Escritura |
|----------------------|--------------------------------------------------|-----------------------|
| **Administrador**    | Todos los módulos                                | Todos                 |
| **Vendedor**         | Dashboard, Existencias, Compras, Órdenes, Pagos  | Todos excepto Pagos   |
| **Aux. Administrativo** | Dashboard, Existencias, Compras, Órdenes, Pagos  | Todos excepto Config  |
| **Aux. Logístico**   | Dashboard, Existencias, Órdenes                  | Solo lectura          |
| **Conductor**        | Órdenes                                          | Solo lectura          |

---

## 📝 Notas Técnicas

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS)
- **Animaciones**: Motion (Framer Motion)
- **Gráficas**: Recharts
- **Notificaciones**: Sonner
- **Iconos**: Lucide React

---

## ✨ Estado del Proyecto

✅ **100% Funcional** - Estructura profesional completa
✅ **Todos los módulos migrados** a `/src/features/`
✅ **Todos los componentes UI** en `/src/shared/components/ui/`
✅ **Sistema de login** con validación y permisos
✅ **CRUD completo** en todos los módulos
✅ **Sistema de traslados** con códigos autogenerados
✅ **Responsive** y optimizado para móviles

---

**Última actualización**: 22 de noviembre de 2025
**Versión**: 2.0.0 (Estructura Profesional)
