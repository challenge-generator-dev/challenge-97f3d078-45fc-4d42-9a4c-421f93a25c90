import type { Server } from 'node:http';

import { startServer } from './server';

/**
 * Punto de entrada del proceso HTTP.
 *
 * La resolución del puerto, la construcción de la aplicación Express y el
 * registro de errores del socket permanecen en sus módulos correspondientes.
 * Este archivo únicamente compone esas piezas y delega el arranque, sin abrir
 * conexiones externas ni ejecutar tareas de infraestructura que puedan impedir
 * que el servidor comience a escuchar.
 */
export function bootstrap(): Server {
  return startServer();
}

/**
 * Permite importar bootstrap desde pruebas u otros módulos sin iniciar un
 * servidor como efecto secundario. Cuando Node ejecuta este archivo de forma
 * directa, require.main coincide con module y se inicia el proceso HTTP.
 */
function isDirectExecution(): boolean {
  return require.main === module;
}

if (isDirectExecution()) {
  bootstrap();
}