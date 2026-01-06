Bitácora de Desarrollo – Prueba Técnica

Fecha: 06-01-2026
Proyecto: Sistema de ingesta de datos desde PDF


1. Objetivo del proyecto

El objetivo fue construir un sistema que:

Lea datos desde un archivo PDF

Normalice la información

La cargue en una base de datos MySQL

Exponga una API con autenticación JWT

Muestre los datos en una interfaz web en Vue

Finalmente, mostrar los datos en PowerBI



2. Desarrollo del Backend

Se creó un proyecto en NestJS desde cero.

Se configuró:

Conexión a MySQL usando TypeORM

Variables de entorno

Swagger para pruebas de API

Se implementó:

Sistema de usuarios

Autenticación JWT con login

Protección de endpoints con guards

CRUD completo para records




3. Ingesta del PDF

Se creó un módulo de ingesta que:

Lee el archivo /data/data.pdf

Extrae el texto usando una librería de PDF

Procesa el texto completo

Normaliza los datos a los campos:

sourceId

date

category

amount

status

description

Se implementó un sistema de upsert por sourceId

Se logró importar correctamente más de 250 registros desde el PDF a MySQL

El endpoint utilizado fue:

POST /records/import





4. Autenticación

Se creó un usuario en la base de datos:

Email: admin@test.com

Password: 123456

Se implementó el endpoint:

POST /auth/login


Que devuelve un JWT válido y permite acceder a los endpoints protegidos.




5. Desarrollo del Frontend

Se creó una aplicación en:

Vue 3

Vuetify 3

Pinia

Axios

Se implementó:

Pantalla de login

Guardado del token en localStorage

Interceptor Axios para enviar token automáticamente

Protección de rutas

Layout con:

Barra superior

Sidebar

Vista principal

Tabla de registros consumiendo la API

La aplicación permite:

Iniciar sesión

Ver los registros cargados desde el PDF

Cerrar sesión




6. Problema con PowerBI

Se intentó conectar PowerBI a MySQL usando:

Conector MySQL

Driver ODBC oficial

Problema encontrado:

Aunque el driver aparece instalado en Windows, PowerBI no lo reconoce

El conector devuelve errores de proveedor / instancia

Se intentó:

Reinstalar drivers

Reinstalar PowerBI

Crear DSN manual

Exportar CSV

El problema persistió y se determinó que es un problema del entorno local y no del código.




7. Estado final del proyecto

Backend completamente funcional

Frontend completamente funcional

Ingesta desde PDF funcionando correctamente

Autenticación JWT funcionando

Más de 250 registros cargados en MySQL

PowerBI no implementado por problema técnico de drivers




8. Conclusión

El objetivo principal del proyecto se cumplió:

El pipeline completo desde PDF hasta base de datos está operativo

La API funciona correctamente

El frontend muestra los datos correctamente

El único punto pendiente es PowerBI, que quedó bloqueado por un problema externo al código.