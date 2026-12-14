import {
  createServer as createNodeHttpServer,
  type Server,
} from 'node:http';
import type { Express } from 'express';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;

const MAX_TCP_PORT = 65_535;

/**
 * Resuelve el puerto sin convertir una variable ausente o inválida en un fallo
 * de arranque. El valor cero se conserva para permitir puertos efímeros en tests.
 */
export function resolvePort(
  rawPort: string | undefined = process.env.PORT,
): number {
  const candidate = rawPort?.trim();

  if (candidate === undefined || candidate === '') {
    return DEFAULT_PORT;
  }

  const port = Number(candidate);

  if (
    !Number.isInteger(port) ||
    port < 0 ||
    port > MAX_TCP_PORT
  ) {
    console.warn(
      `El puerto "${rawPort}" no es válido; se utilizará ${DEFAULT_PORT}.`,
    );
    return DEFAULT_PORT;
  }

  return port;
}

/** Crea el servidor HTTP sin abrir todavía el socket de escucha. */
export function createServer(application: Express): Server {
  return createNodeHttpServer(application);
}

function reportServerError(error: NodeJS.ErrnoException): void {
  console.error(`Error del servidor HTTP: ${error.message}`);
  process.exitCode = 1;
}

/**
 * Inicia la escucha de forma síncrona respecto de la apertura del socket y
 * devuelve el servidor para que el punto de entrada administre su ciclo de vida.
 */
export function startServer(
  port: number = resolvePort(),
  application: Express = createApp(),
): Server {
  const server = createServer(application);

  server.on('error', reportServerError);
  server.listen(port, () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null
        ? address.port
        : port;

    console.log(
      `Servidor HTTP escuchando en http://localhost:${listeningPort}`,
    );
  });

  return server;
}

export default startServer;