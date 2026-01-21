/**
 * EJEMPLO COMPLETO: Formulario con Validaciones en Tiempo Real
 * 
 * Este es un ejemplo funcional completo de cómo implementar validaciones
 * en tiempo real en un formulario del sistema VManage.
 * 
 * Usa este código como plantilla para actualizar tus formularios.
 */

import { useState } from 'react';
import { Input } from '../shared/components/ui/input';
import { Label } from '../shared/components/ui/label';
import { Button } from '../shared/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../shared/components/ui/select';
import { toast } from 'sonner@2.0.3';
import {
  validateTexto,
  validateEmail,
  validateTelefono,
  validateNumeroConGuiones,
  validateSelect,
} from '../utils/validations';

// Interfaz del formulario
interface UsuarioForm {
  tipoDocumento: string;
  numeroDocumento: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  rol: string;
}

export default function EjemploFormularioValidado() {
  // ========================================
  // 1. ESTADOS DEL FORMULARIO
  // ========================================
  const [formTipoDoc, setFormTipoDoc] = useState('CC');
  const [formNumeroDoc, setFormNumeroDoc] = useState('');
  const [formNombre, setFormNombre] = useState('');
  const [formApellido, setFormApellido] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formTelefono, setFormTelefono] = useState('');
  const [formRol, setFormRol] = useState('');

  // ========================================
  // 2. ESTADOS DE VALIDACIÓN
  // ========================================
  const [errors, setErrors] = useState({
    numeroDoc: '',
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    rol: ''
  });

  const [touched, setTouched] = useState({
    numeroDoc: false,
    nombre: false,
    apellido: false,
    email: false,
    telefono: false,
    rol: false
  });

  // ========================================
  // 3. HANDLERS DE CAMBIO (onChange)
  // ========================================
  // Estos handlers validan SOLO si el campo ya fue tocado
  
  const handleNumeroDocChange = (value: string) => {
    setFormNumeroDoc(value);
    if (touched.numeroDoc) {
      setErrors({ ...errors, numeroDoc: validateNumeroConGuiones(value) });
    }
  };

  const handleNombreChange = (value: string) => {
    setFormNombre(value);
    if (touched.nombre) {
      setErrors({ ...errors, nombre: validateTexto(value) });
    }
  };

  const handleApellidoChange = (value: string) => {
    setFormApellido(value);
    if (touched.apellido) {
      setErrors({ ...errors, apellido: validateTexto(value) });
    }
  };

  const handleEmailChange = (value: string) => {
    setFormEmail(value);
    if (touched.email) {
      setErrors({ ...errors, email: validateEmail(value) });
    }
  };

  const handleTelefonoChange = (value: string) => {
    setFormTelefono(value);
    if (touched.telefono) {
      setErrors({ ...errors, telefono: validateTelefono(value) });
    }
  };

  const handleRolChange = (value: string) => {
    setFormRol(value);
    if (touched.rol) {
      setErrors({ ...errors, rol: validateSelect(value, 'rol') });
    }
  };

  // ========================================
  // 4. HANDLERS DE BLUR (onBlur)
  // ========================================
  // Estos handlers marcan el campo como "tocado" y validan
  
  const handleNumeroDocBlur = () => {
    setTouched({ ...touched, numeroDoc: true });
    setErrors({ ...errors, numeroDoc: validateNumeroConGuiones(formNumeroDoc) });
  };

  const handleNombreBlur = () => {
    setTouched({ ...touched, nombre: true });
    setErrors({ ...errors, nombre: validateTexto(formNombre) });
  };

  const handleApellidoBlur = () => {
    setTouched({ ...touched, apellido: true });
    setErrors({ ...errors, apellido: validateTexto(formApellido) });
  };

  const handleEmailBlur = () => {
    setTouched({ ...touched, email: true });
    setErrors({ ...errors, email: validateEmail(formEmail) });
  };

  const handleTelefonoBlur = () => {
    setTouched({ ...touched, telefono: true });
    setErrors({ ...errors, telefono: validateTelefono(formTelefono) });
  };

  const handleRolBlur = () => {
    setTouched({ ...touched, rol: true });
    setErrors({ ...errors, rol: validateSelect(formRol, 'rol') });
  };

  // ========================================
  // 5. VALIDACIÓN COMPLETA DEL FORMULARIO
  // ========================================
  const validateForm = (): boolean => {
    // Validar todos los campos
    const newErrors = {
      numeroDoc: validateNumeroConGuiones(formNumeroDoc),
      nombre: validateTexto(formNombre),
      apellido: validateTexto(formApellido),
      email: validateEmail(formEmail),
      telefono: validateTelefono(formTelefono),
      rol: validateSelect(formRol, 'rol')
    };

    // Marcar todos como tocados
    setTouched({
      numeroDoc: true,
      nombre: true,
      apellido: true,
      email: true,
      telefono: true,
      rol: true
    });

    // Actualizar errores
    setErrors(newErrors);

    // Verificar si hay errores
    const hasErrors = Object.values(newErrors).some(error => error !== '');

    if (hasErrors) {
      toast.error('Por favor corrige los errores en el formulario');
      return false;
    }

    return true;
  };

  // ========================================
  // 6. HANDLER DE SUBMIT
  // ========================================
  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    // Aquí va la lógica para guardar/crear el usuario
    const nuevoUsuario: UsuarioForm = {
      tipoDocumento: formTipoDoc,
      numeroDocumento: formNumeroDoc.trim(),
      nombre: formNombre.trim(),
      apellido: formApellido.trim(),
      email: formEmail.trim(),
      telefono: formTelefono.trim(),
      rol: formRol
    };

    console.log('Usuario a guardar:', nuevoUsuario);
    toast.success('Usuario guardado exitosamente');
    
    // Resetear formulario
    resetForm();
  };

  // ========================================
  // 7. RESETEAR FORMULARIO
  // ========================================
  const resetForm = () => {
    setFormTipoDoc('CC');
    setFormNumeroDoc('');
    setFormNombre('');
    setFormApellido('');
    setFormEmail('');
    setFormTelefono('');
    setFormRol('');
    setErrors({
      numeroDoc: '',
      nombre: '',
      apellido: '',
      email: '',
      telefono: '',
      rol: ''
    });
    setTouched({
      numeroDoc: false,
      nombre: false,
      apellido: false,
      email: false,
      telefono: false,
      rol: false
    });
  };

  // ========================================
  // 8. RENDERIZADO JSX
  // ========================================
  return (
    <div className=\"space-y-4 p-6 bg-white rounded-lg shadow\">
      <h2>Formulario de Usuario con Validaciones en Tiempo Real</h2>
      <p className=\"text-sm text-gray-600\">
        Los campos se validan automáticamente mientras escribes. El borde se pone rojo si hay error.
      </p>

      {/* Fila 1: Tipo de Documento y Número de Documento */}
      <div className=\"grid grid-cols-2 gap-4\">
        {/* Tipo de Documento */}
        <div>
          <Label htmlFor=\"tipo-doc\">Tipo de Documento *</Label>
          <Select value={formTipoDoc} onValueChange={setFormTipoDoc}>
            <SelectTrigger id=\"tipo-doc\">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value=\"CC\">Cédula de Ciudadanía</SelectItem>
              <SelectItem value=\"CE\">Cédula de Extranjería</SelectItem>
              <SelectItem value=\"Pasaporte\">Pasaporte</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Número de Documento */}
        <div>
          <Label htmlFor=\"numero-doc\">N° de Documento *</Label>
          <Input
            id=\"numero-doc\"
            value={formNumeroDoc}
            onChange={(e) => handleNumeroDocChange(e.target.value)}
            onBlur={handleNumeroDocBlur}
            placeholder=\"Ej: 1234567890\"
            className={
              touched.numeroDoc && errors.numeroDoc
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : ''
            }
          />
          {touched.numeroDoc && errors.numeroDoc && (
            <p className=\"text-sm text-red-500 mt-1\">{errors.numeroDoc}</p>
          )}
        </div>
      </div>

      {/* Fila 2: Nombre y Apellido */}
      <div className=\"grid grid-cols-2 gap-4\">
        {/* Nombre */}
        <div>
          <Label htmlFor=\"nombre\">Nombre *</Label>
          <Input
            id=\"nombre\"
            value={formNombre}
            onChange={(e) => handleNombreChange(e.target.value)}
            onBlur={handleNombreBlur}
            placeholder=\"Ej: Juan\"
            className={
              touched.nombre && errors.nombre
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : ''
            }
          />
          {touched.nombre && errors.nombre && (
            <p className=\"text-sm text-red-500 mt-1\">{errors.nombre}</p>
          )}
        </div>

        {/* Apellido */}
        <div>
          <Label htmlFor=\"apellido\">Apellido *</Label>
          <Input
            id=\"apellido\"
            value={formApellido}
            onChange={(e) => handleApellidoChange(e.target.value)}
            onBlur={handleApellidoBlur}
            placeholder=\"Ej: Pérez\"
            className={
              touched.apellido && errors.apellido
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : ''
            }
          />
          {touched.apellido && errors.apellido && (
            <p className=\"text-sm text-red-500 mt-1\">{errors.apellido}</p>
          )}
        </div>
      </div>

      {/* Fila 3: Email y Teléfono */}
      <div className=\"grid grid-cols-2 gap-4\">
        {/* Email */}
        <div>
          <Label htmlFor=\"email\">Email *</Label>
          <Input
            id=\"email\"
            type=\"email\"
            value={formEmail}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={handleEmailBlur}
            placeholder=\"correo@ejemplo.com\"
            className={
              touched.email && errors.email
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : ''
            }
          />
          {touched.email && errors.email && (
            <p className=\"text-sm text-red-500 mt-1\">{errors.email}</p>
          )}
        </div>

        {/* Teléfono */}
        <div>
          <Label htmlFor=\"telefono\">Teléfono *</Label>
          <Input
            id=\"telefono\"
            value={formTelefono}
            onChange={(e) => handleTelefonoChange(e.target.value)}
            onBlur={handleTelefonoBlur}
            placeholder=\"300-123-4567\"
            className={
              touched.telefono && errors.telefono
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : ''
            }
          />
          {touched.telefono && errors.telefono && (
            <p className=\"text-sm text-red-500 mt-1\">{errors.telefono}</p>
          )}
        </div>
      </div>

      {/* Fila 4: Rol */}
      <div>
        <Label htmlFor=\"rol\">Rol *</Label>
        <Select value={formRol} onValueChange={handleRolChange} onOpenChange={(open) => {
          if (!open) handleRolBlur();
        }}>
          <SelectTrigger 
            id=\"rol\"
            className={
              touched.rol && errors.rol
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : ''
            }
          >
            <SelectValue placeholder=\"Selecciona un rol\" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value=\"Administrador\">Administrador</SelectItem>
            <SelectItem value=\"Vendedor\">Vendedor</SelectItem>
            <SelectItem value=\"Auxiliar Administrativo\">Auxiliar Administrativo</SelectItem>
            <SelectItem value=\"Auxiliar de Bodega\">Auxiliar de Bodega</SelectItem>
            <SelectItem value=\"Conductor\">Conductor</SelectItem>
          </SelectContent>
        </Select>
        {touched.rol && errors.rol && (
          <p className=\"text-sm text-red-500 mt-1\">{errors.rol}</p>
        )}
      </div>

      {/* Botones */}
      <div className=\"flex justify-end gap-3 mt-6\">
        <Button variant=\"outline\" onClick={resetForm}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit} className=\"bg-blue-600 hover:bg-blue-700\">
          Guardar Usuario
        </Button>
      </div>

      {/* Información de ayuda */}
      <div className=\"mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg\">
        <h4 className=\"font-semibold text-blue-900 mb-2\">💡 Cómo funciona:</h4>
        <ul className=\"text-sm text-blue-800 space-y-1\">
          <li>• Escribe en un campo y sal de él (blur) para ver la validación</li>
          <li>• El borde se pondrá rojo si hay un error</li>
          <li>• Mientras corriges el error, la validación ocurre en tiempo real</li>
          <li>• El borde vuelve a la normalidad cuando el error se corrige</li>
          <li>• Al intentar guardar, todos los campos se validan</li>
        </ul>
      </div>
    </div>
  );
}

/**
 * NOTAS IMPORTANTES:
 * 
 * 1. Este ejemplo muestra el patrón COMPLETO de validación en tiempo real
 * 2. Copia y adapta este código a tus propios formularios
 * 3. Cambia las funciones de validación según el tipo de campo
 * 4. Mantén la estructura: estados -> handlers onChange/onBlur -> JSX con clases condicionales
 * 5. El login en /src/App.tsx es otro excelente ejemplo de referencia
 * 
 * RECURSOS:
 * - Funciones de validación: /src/utils/validations.ts
 * - Hook personalizado: /src/hooks/useFormValidation.ts
 * - Componentes auto-validados: /src/components/forms/
 * - Documentación: /GUIA_RAPIDA_VALIDACIONES.md
 */
