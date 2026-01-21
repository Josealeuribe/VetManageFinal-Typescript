# Guía Rápida: Agregar Validaciones en Tiempo Real

## ✅ Ya Implementado

### Login (Referencia)
El componente de login en `/src/App.tsx` ya tiene validaciones en tiempo real completamente funcionales. Usa este como referencia.

### Herramientas Creadas
1. `/src/utils/validations.ts` - Funciones de validación
2. `/src/hooks/useFormValidation.ts` - Hook personalizado
3. `/src/components/forms/ValidatedInput.tsx` - Input auto-validado
4. `/src/components/forms/ValidatedTextarea.tsx` - Textarea auto-validado  
5. `/src/utils/formHelpers.ts` - Helpers para formularios

## 🚀 Cómo Aplicar (Método Rápido)

### Paso 1: Importar Validaciones

```typescript
import {
  validateTexto,
  validateEmail,
  validateTelefono,
  validateNumeroConGuiones,
  validateDecimal
} from '../../../utils/validations';
```

### Paso 2: Agregar Estados

```typescript
// ANTES: Solo valores
const [formNombre, setFormNombre] = useState('');

// DESPUÉS: Agregar errors y touched
const [formNombre, setFormNombre] = useState('');
const [errors, setErrors] = useState({ nombre: '', email: '', telefono: '' });
const [touched, setTouched] = useState({ nombre: false, email: false, telefono: false });
```

### Paso 3: Crear Handlers

```typescript
// Handler onChange - válida solo si touched
const handleNombreChange = (value: string) => {
  setFormNombre(value);
  if (touched.nombre) {
    setErrors({ ...errors, nombre: validateTexto(value) });
  }
};

// Handler onBlur - marca como touched y valida
const handleNombreBlur = () => {
  setTouched({ ...touched, nombre: true });
  setErrors({ ...errors, nombre: validateTexto(formNombre) });
};
```

### Paso 4: Actualizar Input

```tsx
{/* ANTES */}
<Input
  value={formNombre}
  onChange={(e) => setFormNombre(e.target.value)}
/>

{/* DESPUÉS */}
<Input
  value={formNombre}
  onChange={(e) => handleNombreChange(e.target.value)}
  onBlur={handleNombreBlur}
  className={
    touched.nombre && errors.nombre
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
      : ''
  }
/>
{touched.nombre && errors.nombre && (
  <p className="text-sm text-red-500 mt-1">{errors.nombre}</p>
)}
```

## 📋 Checklist por Formulario

Para cada formulario en tu sistema:

- [ ] Importar funciones de validación necesarias
- [ ] Agregar estado `errors` con un objeto que tenga una key por cada campo
- [ ] Agregar estado `touched` con un objeto que tenga una key por cada campo
- [ ] Crear función `handleXChange` para cada campo que valide si touched
- [ ] Crear función `handleXBlur` para cada campo que marque como touched
- [ ] Actualizar cada `<Input>` con:
  - `onChange` que llame al handler
  - `onBlur` que llame al handler de blur
  - `className` condicional para borde rojo
- [ ] Agregar mensaje de error debajo de cada input
- [ ] Actualizar función de validación del submit para usar las validaciones

## 📝 Template Completo

```typescript
// 1. IMPORTS
import { useState } from 'react';
import { validateTexto, validateEmail, validateTelefono } from '../../../utils/validations';
import { toast } from 'sonner@2.0.3';

// 2. ESTADOS
const [formNombre, setFormNombre] = useState('');
const [formEmail, setFormEmail] = useState('');
const [formTelefono, setFormTelefono] = useState('');

const [errors, setErrors] = useState({
  nombre: '',
  email: '',
  telefono: ''
});

const [touched, setTouched] = useState({
  nombre: false,
  email: false,
  telefono: false
});

// 3. HANDLERS
const handleNombreChange = (value: string) => {
  setFormNombre(value);
  if (touched.nombre) {
    setErrors({ ...errors, nombre: validateTexto(value) });
  }
};

const handleNombreBlur = () => {
  setTouched({ ...touched, nombre: true });
  setErrors({ ...errors, nombre: validateTexto(formNombre) });
};

const handleEmailChange = (value: string) => {
  setFormEmail(value);
  if (touched.email) {
    setErrors({ ...errors, email: validateEmail(value) });
  }
};

const handleEmailBlur = () => {
  setTouched({ ...touched, email: true });
  setErrors({ ...errors, email: validateEmail(formEmail) });
};

const handleTelefonoChange = (value: string) => {
  setFormTelefono(value);
  if (touched.telefono) {
    setErrors({ ...errors, telefono: validateTelefono(value) });
  }
};

const handleTelefonoBlur = () => {
  setTouched({ ...touched, telefono: true });
  setErrors({ ...errors, telefono: validateTelefono(formTelefono) });
};

// 4. VALIDACIÓN COMPLETA
const validateForm = (): boolean => {
  const newErrors = {
    nombre: validateTexto(formNombre),
    email: validateEmail(formEmail),
    telefono: validateTelefono(formTelefono)
  };
  
  setErrors(newErrors);
  setTouched({ nombre: true, email: true, telefono: true });
  
  const hasErrors = Object.values(newErrors).some(error => error !== '');
  
  if (hasErrors) {
    toast.error('Por favor corrige los errores en el formulario');
    return false;
  }
  
  return true;
};

// 5. JSX
return (
  <div>
    {/* Campo Nombre */}
    <div>
      <Label htmlFor="nombre">Nombre *</Label>
      <Input
        id="nombre"
        value={formNombre}
        onChange={(e) => handleNombreChange(e.target.value)}
        onBlur={handleNombreBlur}
        placeholder="Ej: Juan Pérez"
        className={
          touched.nombre && errors.nombre
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
            : ''
        }
      />
      {touched.nombre && errors.nombre && (
        <p className="text-sm text-red-500 mt-1">{errors.nombre}</p>
      )}
    </div>

    {/* Campo Email */}
    <div>
      <Label htmlFor="email">Email *</Label>
      <Input
        id="email"
        type="email"
        value={formEmail}
        onChange={(e) => handleEmailChange(e.target.value)}
        onBlur={handleEmailBlur}
        placeholder="correo@ejemplo.com"
        className={
          touched.email && errors.email
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
            : ''
        }
      />
      {touched.email && errors.email && (
        <p className="text-sm text-red-500 mt-1">{errors.email}</p>
      )}
    </div>

    {/* Campo Teléfono */}
    <div>
      <Label htmlFor="telefono">Teléfono *</Label>
      <Input
        id="telefono"
        value={formTelefono}
        onChange={(e) => handleTelefonoChange(e.target.value)}
        onBlur={handleTelefonoBlur}
        placeholder="300-123-4567"
        className={
          touched.telefono && errors.telefono
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
            : ''
        }
      />
      {touched.telefono && errors.telefono && (
        <p className="text-sm text-red-500 mt-1">{errors.telefono}</p>
      )}
    </div>

    <Button onClick={() => validateForm() && handleSubmit()}>
      Guardar
    </Button>
  </div>
);
```

## 🎯 Validaciones Disponibles

| Función | Uso |
|---------|-----|
| `validateTexto(value)` | Nombres, títulos (min 2 caracteres, sin caracteres especiales) |
| `validateEmail(value)` | Emails válidos |
| `validateTelefono(value)` | Teléfonos (números, espacios, guiones, paréntesis) |
| `validateNumeroConGuiones(value)` | Documentos (números y guiones) |
| `validateNumero(value)` | Solo números |
| `validateDecimal(value)` | Precios, cantidades |
| `validateNIT(value)` | NITs colombianos |
| `validatePorcentaje(value)` | 0-100 |
| `validateTextoExtendido(value)` | Descripciones, direcciones |
| `validateCodigo(value)` | Códigos alfanuméricos |
| `validateFecha(value)` | Fechas válidas |
| `validateSelect(value)` | Selects requeridos |

## 💡 Tips

1. **Mantén coherencia**: Usa el mismo patrón en todos los formularios
2. **Mensajes claros**: Los errores deben decir exactamente qué está mal
3. **No valides prematuramente**: Solo valida después del primer blur
4. **Valida todo al submit**: Asegúrate de validar todos los campos al enviar
5. **Usa el login como referencia**: Ya está perfectamente implementado

## ⚡ Método Alternativo: Componentes Auto-Validados

Si prefieres menos código, usa los componentes que ya tienen validación integrada:

```tsx
import { ValidatedInput } from '../../../components/forms/ValidatedInput';

<ValidatedInput
  id="nombre"
  label="Nombre"
  value={formNombre}
  onChange={setFormNombre}
  validator={validateTexto}
  placeholder="Ej: Juan Pérez"
  required
/>
```

¡Listo! Con esto puedes implementar validaciones en tiempo real en todos los formularios del sistema VManage.
