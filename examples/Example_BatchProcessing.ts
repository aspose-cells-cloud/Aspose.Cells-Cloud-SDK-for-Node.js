// <copyright company="Aspose" file="Example_BatchProcessing.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Batch processing with `CellsCloudClient.doBatch`: several requests are
 * executed in order and every RichResponse is returned.
 *
 * Run from this directory:
 *   node Example_BatchProcessing.js
 */
import { GetWorksheetsRequest } from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, ensureFolder, run } from './_common.js';

const FOLDER = 'NodeSDKExamples';

run(async () => {
  const client = clientFromEnv();
  await ensureFolder(client, FOLDER);

  for (const name of ['Book1.xlsx', 'BookText.xlsx']) {
    await client.uploadFile(`${FOLDER}/${name}`, dataPath(name));
  }

  const responses = await client.doBatch([
    new GetWorksheetsRequest('Book1.xlsx', { folder: FOLDER }),
    new GetWorksheetsRequest('BookText.xlsx', { folder: FOLDER }),
  ]);

  for (const [index, response] of responses.entries()) {
    console.log(
      `Request ${index + 1}: HTTP ${response.statusCode}`,
      JSON.stringify(response.getJson(), null, 2),
    );
  }
});
