# Validaciones en Tiempo Real - VManage

## Implementado ✅

### Utilerías y Hooks Creados

1. **`/src/utils/validations.ts`** - Funciones de validación reutilizables
2. **`/src/hooks/useFormValidation.ts`** - Hook personalizado para manejar validaciones
3. **`/src/components/forms/ValidatedInput.tsx`** - Componente Input con validación integrada
4. **`/src/components/forms/ValidatedTextarea.tsx`** - Componente Textarea con validación integrada

### Módulos con Validación en Tiempo Real

- ✅ **Login** (`/src/App.tsx`) - COMPLETO

### Patrón de Implementación

Para implementar validaciones en tiempo real en cualquier formulario, sigue este patrón:

#### 1. Estados Necesarios

```typescript
// Estados del formulario
const [formValue, setFormValue] = useState('');

// Estados de validación
const [errors, setErrors] = useState<{[key: string]: string}>({});
const [touched, setTouched] = useState<{[key: string]: boolean}>({});
```

#### 2. Funciones de Validación

```typescript
import {
  validateTexto,
  validateEmail,
  validateTelefono,
  validateNumeroConGuiones,
  validateDecimal,
  // ...otras validaciones
} from '../../../utils/validations';

// Función de validación específica del campo
const validateNombre = (value: string): string => {
  if (!value.trim()) {
    return 'El nombre es requerido';
  }
  if (value.trim().length < 2) {
    return 'Mínimo 2 caracteres';
  }
  if (/[<>{}[\]\\\/]/.test(value)) {
    return 'Caracteres no permitidos detectados';
  }
  return '';
};
```

#### 3. Handlers de Cambio y Blur

```typescript
// Handler para onChange - valida solo si el campo ya fue tocado
const handleNombreChange = (value: string) => {
  setFormValue(value);
  if (touched.nombre) {
    setErrors({ ...errors, nombre: validateNombre(value) });
  }
};

// Handler para onBlur - marca como tocado y valida
const handleNombreBlur = () => {
  setTouched({ ...touched, nombre: true });
  setErrors({ ...errors, nombre: validateNombre(formValue) });
};
```

#### 4. Input con Validación Visual

```tsx
<div>
  <Label htmlFor="nombre">Nombre *</Label>
  <Input
    id="nombre"
    value={formNombre}
    onChange={(e) => handleNombreChange(e.target.value)}
    onBlur={handleNombreBlur}
    placeholder="Ej: Juan"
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
```

### Validaciones Disponibles

La utilería `/src/utils/validations.ts` incluye:

- `validateNumero()` - Solo números
- `validateNumeroConGuiones()` - Números y guiones (para documentos)
- `validateTelefono()` - Teléfonos con formato
- `validateEmail()` - Emails válidos
- `validateTexto()` - Texto simple (nombres, títulos)
- `validateTextoExtendido()` - Texto con más caracteres (descripciones, direcciones)
- `validateNIT()` - NITs colombianos
- `validateDecimal()` - Números decimales (precios, cantidades)
- `validatePorcentaje()` - Porcentajes (0-100)
- `validateCodigo()` - Códigos alfanuméricos
- `validateURL()` - URLs válidas
- `validateFecha()` - Fechas válidas
- `validateFechaFutura()` - Fechas futuras
- `validateSelect()` - Selects/Dropdowns

### Componentes Reutilizables

#### ValidatedInput

```tsx
import { ValidatedInput } from '../../../components/forms/ValidatedInput';

<ValidatedInput
  id="nombre"
  label="Nombre"
  value={formNombre}
  onChange={setFormNombre}
  validator={validateTexto}
  placeholder="Ej: Juan"
  required
/>
```

#### ValidatedTextarea

```tsx
import { ValidatedTextarea } from '../../../components/forms/ValidatedTextarea';

<ValidatedTextarea
  id="descripcion"
  label="Descripción"
  value={formDescripcion}
  onChange={setFormDescripcion}
  validator={(value) => validateTextoExtendido(value, 10)}
  placeholder="Escribe una descripción"
  rows={4}
  required
/>
```

## Próximos Pasos

Para aplicar validaciones en tiempo real a cada módulo:

1. **Importar las utilidades de validación**
2. **Agregar estados de `errors` y `touched`**
3. **Crear handlers de cambio y blur para cada campo**
4. **Actualizar cada `<Input>` con las clases condicionales**
5. **Mostrar mensajes de error debajo de cada input**

### Ejemplo Completo: Formulario de Usuario

```typescript
import { useState } from 'react';
import {
  validateTexto,
  validateEmail,
  validateTelefono,
  validateNumeroConGuiones,
  validateSelect,
} from '../../../utils/validations';

function UsuariosForm() {
  // Estados del formulario
  const [formNombre, setFormNombre] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formTelefono, setFormTelefono] = useState('');
  const [formNumeroDoc, setFormNumeroDoc] = useState('');
  
  // Estados de validación
  const [errors, setErrors] = useState({
    nombre: '',
    email: '',
    telefono: '',
    numeroDoc: ''
  });
  const [touched, setTouched] = useState({
    nombre: false,
    email: false,
    telefono: false,
    numeroDoc: false
  });

  // Handlers de cambio
  const handleNombreChange = (value: string) => {
    setFormNombre(value);
    if (touched.nombre) {
      setErrors({ ...errors, nombre: validateTexto(value) });
    }
  };

  const handleEmailChange = (value: string) => {
    setFormEmail(value);
    if (touched.email) {
      setErrors({ ...errors, email: validateEmail(value) });
    }
  };

  // Handlers de blur
  const handleNombreBlur = () => {
    setTouched({ ...touched, nombre: true });
    setErrors({ ...errors, nombre: validateTexto(formNombre) });
  };

  const handleEmailBlur = () => {
    setTouched({ ...touched, email: true });
    setErrors({ ...errors, email: validateEmail(formEmail) });
  };

  // Validación completa del formulario
  const validateForm = (): boolean => {
    const newErrors = {
      nombre: validateTexto(formNombre),
      email: validateEmail(formEmail),
      telefono: validateTelefono(formTelefono),
      numeroDoc: validateNumeroConGuiones(formNumeroDoc)
    };
    
    setErrors(newErrors);
    setTouched({
      nombre: true,
      email: true,
      telefono: true,
      numeroDoc: true
    });

    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      toast.error('Por favor corrige los errores en el formulario');
      return;
    }
    
    // Procesar el formulario...
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Campo Nombre */}
      <div>
        <Label htmlFor="nombre">Nombre *</Label>
        <Input
          id="nombre"
          value={formNombre}
          onChange={(e) => handleNombreChange(e.target.value)}
          onBlur={handleNombreBlur}
          placeholder="Ej: Juan"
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

      {/* ...más campos... */}

      <Button type="submit">Guardar</Button>
    </form>
  );
}
```

## Notas Importantes

1. **La validación ocurre en tiempo real** - Tan pronto como el usuario escribe, si el campo ya fue "tocado" (touched), se valida automáticamente
2. **El borde rojo aparece inmediatamente** - Cuando hay un error y el campo fue tocado
3. **Mensajes claros** - Cada error muestra un mensaje específico de qué está mal
4. **Sin validación prematura** - No se valida hasta que el usuario haya interactuado con el campo (onBlur por primera vez)
5. **Validación completa al enviar** - Al hacer submit, se validan todos los campos y se marcan todos como touched

## Beneficios

✅ **Feedback inmediato** - El usuario ve los errores mientras escribe
✅ **Mejor UX** - No tiene que esperar al submit para saber si hay errores
✅ **Menos errores** - Previene que el usuario envíe datos incorrectos
✅ **Mensajes claros** - Indica exactamente qué está mal con cada campo
✅ **Reutilizable** - Las funciones y componentes se pueden usar en cualquier formulario
