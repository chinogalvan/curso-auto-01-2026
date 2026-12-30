import type { Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

/**
 * ES-MX: Guarda una captura de pantalla en formato PNG con el nombre
 *        del caso de prueba y su número consecutivo. El caso de prueba
 *        es responsable de incrementar el contador.
 * EN-US: Saves a PNG screenshot using the test case name and its
 *        sequential number. The test case is responsible for
 *        incrementing the counter.
 */
export async function saveScreenshot(
  page: Page,
  testCaseName: string,
  counter: number,
  outputFolder: string = 'test-results/screenshots',
): Promise<string> {
  // ES-MX: Valida que el contador sea un número entero no negativo.
  // EN-US: Validates that the counter is a non-negative integer.
  if (!Number.isSafeInteger(counter) || counter < 0) {
    throw new Error('The counter must be a non-negative integer.');
  }

  // ES-MX: Reemplaza los caracteres no válidos en nombres de archivo.
  // EN-US: Replaces characters that are invalid in file names.
  const safeTestCaseName = testCaseName.trim().replace(/[<>:"/\\|?*\x00-\x1F]/g, '_');

  if (!safeTestCaseName) {
    throw new Error('The test case name cannot be empty.');
  }

  // ES-MX: Completa el consecutivo con ceros a la izquierda (001, 002, etc.).
  // EN-US: Pads the sequential number with leading zeros (001, 002, etc.).
  const sequenceNumber = String(counter).padStart(3, '0');

  // ES-MX: Construye la ruta absoluta de la captura.
  // EN-US: Builds the absolute path to the screenshot.
  const outputDirectory = resolve(outputFolder);
  const screenshotPath = join(
    outputDirectory,
    `${safeTestCaseName}_${sequenceNumber}.png`,
  );

  // ES-MX: Crea la carpeta de destino si todavía no existe.
  // EN-US: Creates the output folder if it does not already exist.
  await mkdir(outputDirectory, { recursive: true });

  // ES-MX: Captura la página completa y guarda la imagen en la ruta indicada.
  // EN-US: Captures the full page and saves the image to the specified path.
  await page.screenshot({
    path: screenshotPath,
    fullPage: true,
  });

  return screenshotPath;
}