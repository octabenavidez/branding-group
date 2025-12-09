# Configuración de EmailJS

Para que el formulario de contacto funcione, necesitas configurar EmailJS:

## Pasos para configurar:

1. **Crear cuenta en EmailJS**
   - Ve a https://www.emailjs.com/
   - Crea una cuenta gratuita

2. **Crear un Email Service**
   - En el dashboard, ve a "Email Services"
   - Haz clic en "Add New Service"
   - Selecciona tu proveedor de email (Gmail, Outlook, etc.)
   - Conecta tu cuenta y guarda el **Service ID**

3. **Crear un Email Template**
   - Ve a "Email Templates"
   - Haz clic en "Create New Template"
   - Configura el template con estos campos:
     ```
     De: {{name}} <{{email}}>
     Para: octaescuelaoficio@gmail.com
     Asunto: {{subject}}
     Contenido:
     
     Nombre: {{name}}
     Email: {{email}}
     Asunto: {{subject}}
     
     Mensaje:
     {{message}}
     ```
   - Guarda el template y copia el **Template ID**

4. **Obtener tu Public Key**
   - Ve a "Account" → "General"
   - Copia tu **Public Key**

5. **Actualizar el código**
   - Abre `src/components/sections/FloatingContact.jsx`
   - Reemplaza en la función `handleSubmit`:
     - `YOUR_SERVICE_ID` con tu Service ID
     - `YOUR_TEMPLATE_ID` con tu Template ID
     - `YOUR_PUBLIC_KEY` con tu Public Key

## Ejemplo de configuración:

```javascript
await emailjs.send(
  "service_abc123",        // Tu Service ID
  "template_xyz789",      // Tu Template ID
  templateParams,
  {
    publicKey: "abcdefghijklmnop", // Tu Public Key
  }
);
```

¡Listo! El formulario debería funcionar correctamente.

