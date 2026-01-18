# IzyAcademy - Proyecto de Formación

Repositorio con la landing page y el sistema de autenticación de IzyAcademy.

## Estructura de carpetas

- `backend/`: Código del servidor (Express).
- `src/`: Aplicación React.
- `src/componentes/`: Navbar, Footer, etc.
- `src/pages/`: Pestañas y vistas principales.

## Guía de uso

### Iniciar el servidor (Backend)
Desde la carpeta raíz:
```bash
cd backend
npm install
node server.js
```
El servidor escucha en el puerto 5000.

### Iniciar el frontend
Desde la carpeta raíz del proyecto:
```bash
npm install
npm run dev
```

## Funcionalidades técnicas destacadas

1. **Validaciones**: Control exhaustivo en el formulario de registro (nombres sin números, email correcto y contraseñas iguales).
2. **Seguridad**: Opción para ver la contraseña antes de enviar los datos.
3. **UX**: Alertas de sistema integradas y ocultamiento de secciones de registro para usuarios ya identificados.
4. **Layout**: Footer global y Navbar con submenús.

---
Q-Vision Technologies - 2026
