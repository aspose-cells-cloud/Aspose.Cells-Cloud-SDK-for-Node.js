// <copyright company="Aspose" file="_common.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Shared helpers for the Node.js SDK examples.
 *
 * Credentials are read from the environment so the examples never contain
 * secrets. The SDK is imported by its package name; when the examples run
 * from a checkout of this SDK, Node resolves it through the package's own
 * `exports` map.
 */
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { CellsCloudClient, CreateFolderRequest } from 'aspose-cells-cloud';

const HERE = dirname(fileURLToPath(import.meta.url));

/** Directory containing the example fixture files. */
export const DATA_DIR = join(HERE, 'data');

/** Directory where example outputs are written (git-ignored). */
export const OUTPUT_DIR = join(HERE, 'output');

/** Resolves a fixture name against `examples/data/`. */
export function dataPath(name) {
  return join(DATA_DIR, name);
}

/** Resolves an output name against `examples/output/` and creates the dir. */
export function outputPath(name) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  return join(OUTPUT_DIR, name);
}

/**
 * Builds a client from the standard Cells Cloud environment variables:
 * `CellsCloudClientId`, `CellsCloudClientSecret` and optionally
 * `CellsCloudApiBaseUrl`. `ProductClientId` / `ProductClientSecret` are
 * accepted as aliases for parity with the Go examples.
 */
export function clientFromEnv() {
  const clientId = process.env.CellsCloudClientId || process.env.ProductClientId || '';
  const clientSecret = process.env.CellsCloudClientSecret || process.env.ProductClientSecret || '';
  if (!clientId || !clientSecret) {
    throw new Error(
      'Set CellsCloudClientId and CellsCloudClientSecret (optionally CellsCloudApiBaseUrl) before running an example.',
    );
  }
  return new CellsCloudClient(
    clientId,
    clientSecret,
    process.env.CellsCloudApiBaseUrl || undefined,
  );
}

/**
 * Creates a cloud storage folder if it does not exist yet. Failures are
 * ignored because the folder may already be present.
 */
export async function ensureFolder(client, path) {
  try {
    await client.do(new CreateFolderRequest(path));
  } catch {
    /* already exists (or the storage creates it on upload) */
  }
}

/** Wraps an async example body and reports failures without a stack dump. */
export function run(main) {
  main().catch((error) => {
    console.error('Error:', error && error.message ? error.message : error);
    process.exitCode = 1;
  });
}
