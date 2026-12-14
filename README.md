# Exposición de Catálogo de Productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Los productos tienen nombre, precio y stock. El sistema debe validar que los nombres no sean duplicados y que los precios no sean negativos. Además, debe manejar los errores de manera centralizada.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de Endpoints

**Objetivo:** Definir los endpoints necesarios para exponer el catálogo de productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Materializa el contrato HTTP en ProductRouter con GET /products y GET /products/:productId; la documentación puede generarse como apoyo, pero no sustituye el código.
- Delega las consultas en ProductService e implementa el acceso al catálogo mediante el puerto ProductRepository.
- Comprueba el contrato con pruebas de aceptación, incluidos catálogo vacío, producto inexistente y fallos del repositorio.

**Entregable:** Definición ejecutable de los endpoints del catálogo, sus casos de uso y un repositorio en memoria, verificados mediante pruebas de aceptación.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los métodos HTTP apropiados para cada operación.
- Piensa en cómo estructurar la información de los productos.

</details>

### Fase 2: Implementación de Validaciones

**Objetivo:** Implementar las validaciones necesarias para los productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar la validación para que los nombres de los productos no sean duplicados.
- Implementar la validación para que los precios de los productos no sean negativos.

**Entregable:** Código que implementa las validaciones de los productos.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza middlewares para centralizar las validaciones.
- Considera cómo manejar los errores de validación.

</details>

### Fase 3: Manejo Centralizado de Errores

**Objetivo:** Implementar un manejo centralizado de errores para los endpoints.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Crear un middleware para manejar los errores de manera centralizada.
- Asegurar que los errores de validación y otros errores sean manejados de manera consistente.

**Entregable:** Código que implementa el manejo centralizado de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza un middleware global para capturar y formatear los errores.
- Considera cómo comunicar los errores al cliente de manera clara y concisa.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y por qué son importantes en este sistema?
- **paraQueSirve**: ¿Para qué sirven las validaciones en los productos y cómo se implementan?
- **comoSeUsa**: ¿Cómo se usa un middleware para manejar errores de manera centralizada?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al validar productos y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica el manejo centralizado de errores y cómo se justifican?

## Criterios de Evaluacion

- Definición correcta de endpoints REST para el catálogo de productos.
- Implementación de validaciones para nombres y precios de productos.
- Manejo centralizado de errores en los endpoints.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de Endpoints | Diseño de endpoints REST y adaptación entre HTTP y casos de uso | `src/infrastructure/http/routes/product-router.ts:ProductRouter` | GET /products responde 200 con una colección JSON y metadatos de paginación; un catálogo vacío responde 200 con una colección vacía.; GET /products/:productId responde 200 para un producto existente.; Un identificador inexistente produce ProductNotFoundError y una falla del repositorio se propaga sin convertirse en una respuesta vacía. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de Endpoints | Implementación de casos de uso detrás de puertos | `src/application/services/product-service.ts:ProductService` | GET /products responde 200 con una colección JSON y metadatos de paginación; un catálogo vacío responde 200 con una colección vacía.; GET /products/:productId responde 200 para un producto existente.; Un identificador inexistente produce ProductNotFoundError y una falla del repositorio se propaga sin convertirse en una respuesta vacía. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de Endpoints | Implementación de un adaptador de persistencia detrás de un puerto | — | GET /products responde 200 con una colección JSON y metadatos de paginación; un catálogo vacío responde 200 con una colección vacía.; GET /products/:productId responde 200 para un producto existente.; Un identificador inexistente produce ProductNotFoundError y una falla del repositorio se propaga sin convertirse en una respuesta vacía. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de Validaciones | Validación y normalización de entradas externas | `src/application/validation/product-validator.ts:ProductValidator` | page y limit se normalizan a valores enteros, usan page=1 y limit=20 por defecto y rechazan valores fuera de los límites definidos.; productId se recorta y debe ser un texto no vacío de como máximo 64 caracteres.; Cuando la validación falla, el middleware entrega el error a next y no permite continuar hacia el caso de uso. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Validaciones | Integración de validaciones como middleware de Express | `src/infrastructure/http/middlewares/product-validation-middleware.ts:ProductValidationMiddleware` | page y limit se normalizan a valores enteros, usan page=1 y limit=20 por defecto y rechazan valores fuera de los límites definidos.; productId se recorta y debe ser un texto no vacío de como máximo 64 caracteres.; Cuando la validación falla, el middleware entrega el error a next y no permite continuar hacia el caso de uso. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Manejo Centralizado de Errores | Mapeo centralizado de errores de dominio y de entrada a respuestas HTTP | `src/application/errors/http-error-mapper.ts:HttpErrorMapper` | ProductValidationError se traduce a 400 con código INVALID_PRODUCT_REQUEST y ProductNotFoundError a 404 con código PRODUCT_NOT_FOUND.; Un cuerpo JSON malformado se traduce a 400 con código MALFORMED_JSON.; Un error desconocido produce 500 con un mensaje genérico, sin filtrar stack ni detalles internos, y los errores posteriores al envío de cabeceras se delegan al manejador de Express. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Manejo Centralizado de Errores | Construcción del middleware terminal de errores de Express | `src/infrastructure/http/middlewares/error-handler-middleware.ts:ErrorHandlerMiddleware` | ProductValidationError se traduce a 400 con código INVALID_PRODUCT_REQUEST y ProductNotFoundError a 404 con código PRODUCT_NOT_FOUND.; Un cuerpo JSON malformado se traduce a 400 con código MALFORMED_JSON.; Un error desconocido produce 500 con un mensaje genérico, sin filtrar stack ni detalles internos, y los errores posteriores al envío de cabeceras se delegan al manejador de Express. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
