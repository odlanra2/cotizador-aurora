# Si el proyecto crece

## Stack propuesto

**Laravel (PHP) + PostgreSQL + Redis + almacenamiento S3-compatible + colas de trabajo (Laravel Queue/Horizon) + una pasarela de pagos.**

**Por qué Laravel:**

- Trae resuelto buena parte de lo que necesitamos: autenticación con JWT (Sanctum o `tymon/jwt-auth`), validación, migraciones, ORM y políticas de acceso.
- Redis cubre los tokens JWT, las sesiones, la caché del catálogo y las colas, sin sumar otra infraestructura.
- Despliegue sencillo y conocido (PHP-FPM + Nginx), con mucha documentación y facilidad para encontrar equipo.
- La alternativa sería Node (NestJS/Express), pero en Laravel el backend queda más rápido de montar y mantener.

## Dónde vivirían los datos

- **PostgreSQL administrado**: usuarios, cotizaciones, planes y tarifas versionadas, con backups y migraciones.
- **Redis**: tokens JWT (acceso/refresh y revocación), sesiones, caché del catálogo y colas de trabajo.
- **Almacenamiento de objetos (S3-compatible)**: PDFs de cotizaciones y documentos, con URLs firmadas.
- **Pasarela de pagos**: solo guardamos la referencia de la transacción; los datos de tarjeta viven en la pasarela.
- Entornos separados (dev, staging, producción) y configuración por variables de entorno.

## Qué cambiaría del frontend

- Autenticación real con **JWT**: token de acceso en memoria y refresh en cookie `HttpOnly` + `Secure`; guards por rol.
- Datos desde la API (HttpClient + signals), con estados de carga, error y reintentos.
- Cotizaciones guardadas: historial, retomar una cotización, descargar PDF y paginación.
- Modelo multiaseguradora: normalizar `aseguradora → plan → tarifas` con vigencia (versionado) y comparación dinámica.
- Validación compartida frontend/backend, i18n (es/en), analítica solo con consentimiento 

## Datos personales y de salud

**Qué guardaría**

- Cuenta: nombre, correo y contraseña **hasheada** (bcrypt o Argon2id).
- Cotización: plan, cobertura, precio cotizado, fecha y estado.
- Para recalcular el precio: edad al momento de cotizar y si fuma (sí/no). La fecha de nacimiento solo si se necesita para contratar, con acceso restringido.

**Qué NO guardaría**

- Contraseñas en texto plano ni datos de tarjeta: los maneja la pasarela.
- Información de salud que no cambie el precio.
- Datos reales en pruebas.

**Cómo los protegería**

- HTTPS, contraseñas hasheadas, cifrado en reposo y backups cifrados.
- Acceso por roles, registro de auditoría y mínimo privilegio.
- Retención definida, consentimiento y política de privacidad; exportación y borrado si el usuario lo pide.

**Quién podría verlos**

- El usuario ve solo sus propias cotizaciones.
- El asesor asignado ve los datos necesarios para contactarlo.
- Los administradores tienen acceso limitado y auditado.

## Fases

1. API, autenticación JWT, PostgreSQL, persistencia de cotizaciones y colas de trabajo.
2. Multiaseguradora y panel de tarifas con vigencias.
3. Pagos con la pasarela elegida y facturación.
4. Observabilidad y optimización continua.
