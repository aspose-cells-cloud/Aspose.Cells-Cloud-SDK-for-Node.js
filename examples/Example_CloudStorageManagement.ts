// <copyright company="Aspose" file="Example_CloudStorageManagement.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Cloud storage management: upload, list, download and delete a file.
 *
 * Run from this directory:
 *   node Example_CloudStorageManagement.js
 */
import { writeFileSync } from 'node:fs';

import { DeleteFileRequest, GetFilesListRequest } from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, ensureFolder, outputPath, run } from './_common.js';

const FOLDER = 'NodeSDKExamples';
const REMOTE = `${FOLDER}/Book1.xlsx`;

run(async () => {
  const client = clientFromEnv();
  await ensureFolder(client, FOLDER);

  await client.uploadFile(REMOTE, dataPath('Book1.xlsx'));
  console.log(`Uploaded Book1.xlsx to ${REMOTE}`);

  const listing = await client.do(new GetFilesListRequest({ path: FOLDER }));
  console.log('Files in the folder:', JSON.stringify(listing.getJson(), null, 2));

  const downloaded = await client.downloadFile(REMOTE);
  const output = outputPath('Book1-downloaded.xlsx');
  writeFileSync(output, downloaded.toBytes());
  console.log(`Downloaded ${REMOTE} to ${output}`);

  await client.do(new DeleteFileRequest(REMOTE));
  console.log(`Deleted ${REMOTE}`);
});
