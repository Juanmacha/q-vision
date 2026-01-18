# Especificaciones Técnicas - IzyAcademy

Este documento describe la arquitectura y las funcionalidades implementadas en el proyecto IzyAcademy.

## Estructura del Sistema
El proyecto se divide en un cliente desarrollado con React y un servidor de respaldo (mock) desarrollado con Node.js y Express.

---

## Desarrollo Frontend

### Componentes de Interfaz
- **Navegación (Navbar)**: Implementa menús desplegables y lógica de sesión. El estado del usuario se gestiona de forma global para actualizar la UI tras el login.
- **Pie de Página (Footer)**: Componente independiente que centraliza la información de la empresa y los enlaces legales.
- **Sección de Novedades**: Maquetación basada en tarjetas con diseño responsivo.

### Lógica de Formularios y Seguridad
- **Validación del Registro**: Se han implementado filtros en tiempo real:
    - Restricción de caracteres numéricos en campos de nombre.
    - Validación de sintaxis de correo electrónico.
    - Control de longitud y coincidencia de contraseñas.
- **Control de Visibilidad**: Toggle funcional para alternar entre texto y password en los campos sensibles.
- **Gestión de Sesión**: Inclusión de logout funcional y persistencia volátil del usuario.
- **Notificaciones**: Uso de SweetAlert2 para feedback de éxito/error en operaciones críticas.

---

## Configuración del Backend

Se ha habilitado un servidor en el directorio `/backend` para procesar las peticiones del cliente.

### API Endpoints
- **POST `/api/register`**: Procesa el alta de nuevos usuarios aplicando validaciones de servidor.
- **POST `/api/login`**: Valida credenciales contra la base de datos volátil y autoriza el acceso.

### Configuración Técnica
- Servidor: Express.js.
- Puerto: 5000.
- Soporte CORS habilitado para comunicación con el puerto 5173.

---

## Requerimientos Implementados
- [x] Extracción del Footer a componente reutilizable.
- [x] Bloqueo de números en nombres.
- [x] Validación de formato de email.
- [x] Verificación de coincidencia de claves.
- [x] Integración de API Fetch para Login/Registro.
- [x] Ocultamiento dinámico del bloque de registro para usuarios logueados.
- [x] Funcionalidad de cierre de sesión.
- [x] Interruptor de visibilidad de contraseña.
- [x] Alertas personalizadas.
