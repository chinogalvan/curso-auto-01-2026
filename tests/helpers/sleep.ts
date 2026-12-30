/**
 * ES-MX: Pausa de manera asíncrona la ejecución durante el tiempo indicado
 *        en milisegundos, sin bloquear el hilo principal.
 * EN-US: Asynchronously pauses execution for the specified number of
 *        milliseconds without blocking the main thread.
 */

export const sleep = (milliseconds: number): Promise<void> =>
    new Promise<void>((resolve) => {
        // ES-MX: Resuelve la promesa cuando termina el tiempo de espera.
        // EN-US: Resolves the promise when the delay ends.
        setTimeout(resolve, milliseconds);
    });