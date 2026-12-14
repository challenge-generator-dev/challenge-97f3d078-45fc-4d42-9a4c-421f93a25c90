# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición de Catálogo de Productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal ligera por capas: modelos y errores de dominio, puertos de entrada y salida, casos de uso, adaptadores HTTP y de persistencia en memoria, y composición de dependencias en el borde de la aplicación. |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- ts-node 10.9.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de Endpoints**: Definición ejecutable de los endpoints del catálogo, sus casos de uso y un repositorio en memoria, verificados mediante pruebas de aceptación.
- **Fase 2 — Implementación de Validaciones**: Código que implementa las validaciones de los productos.
- **Fase 3 — Manejo Centralizado de Errores**: Código que implementa el manejo centralizado de errores.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/infrastructure/http/routes/product-router.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/product-service.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/validation/product-validator.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middlewares/product-validation-middleware.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/errors/http-error-mapper.ts` — La pieza p6 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middlewares/error-handler-middleware.ts` — La pieza p7 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (1)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `src/app.ts` — `Response.json`
      Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (30)

- `package.json`
- `tsconfig.json`
- `src/domain/models/product.ts`
- `src/domain/models/product-page.ts`
- `src/domain/models/product-query.ts`
- `src/domain/models/contract-types.ts`
- `src/domain/models/mapped-http-error.ts`
- `src/domain/errors/product-validation-error.ts`
- `src/infrastructure/http/routes/product-router.ts`
- `src/application/services/product-service.ts`
- `src/application/validation/product-validator.ts`
- `src/infrastructure/http/middlewares/product-validation-middleware.ts`
- `src/application/errors/http-error-mapper.ts`
- `src/infrastructure/http/middlewares/error-handler-middleware.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/domain/errors/product-not-found-error.ts`
- `src/domain/errors/product-invariant-error.ts`
- `src/domain/ports/product-repository.ts`
- `src/application/ports/product-catalog.ts`
- `src/application/ports/request-validator.ts`
- `src/infrastructure/http/ports/product-request-validation.ts`
- `src/application/ports/error-mapper.ts`
- `src/application/validation/product-integrity-validator.ts`
- `src/infrastructure/persistence/in-memory-product-repository.ts`
- `src/infrastructure/persistence/product-seed.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain/models` (presente)
- `src/domain/errors` (presente)
- `src/domain/ports` (presente)
- `src/application/ports` (presente)
- `src/application/services` (presente)
- `src/application/validation` (presente)
- `src/application/errors` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/http/ports` (presente)
- `src/infrastructure/http/routes` (presente)
- `src/infrastructure/http/middlewares` (presente)
- `src/__tests__/application` (ausente)
- `src/__tests__/http` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal ligera por capas: modelos y errores de dominio, puertos de entrada y salida, casos de uso, adaptadores HTTP y de persistencia en memoria, y composición de dependencias en el borde de la aplicación.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores (corrida e2e c2-1)
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
