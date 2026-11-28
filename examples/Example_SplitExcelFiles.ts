// <copyright company="Aspose" file="Example_SplitExcelFiles.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Split examples:
 * - local: split by worksheets; the v4 endpoint returns a zip archive,
 * - cloud: split into files under a cloud folder.
 *
 * Run from this directory:
 *   node Example_SplitExcelFiles.js
 */
import { dataprocessing, FilePathSink, FilePathSource, WorkbookRef } from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, ensureFolder, outputPath, run } from './_common.js';

const FOLDER = 'NodeSDKExamples';
const NAME = 'EmployeeSalesSummary.xlsx';
const OUT_FOLDER = `${FOLDER}/Split`;

run(async () => {
  const client = clientFromEnv();

  // Local split to a zip archive.
  await dataprocessing.splitSpreadsheet(
    client,
    new FilePathSource(dataPath(NAME)),
    new FilePathSink(outputPath('EmployeeSalesSummary-split.zip')),
    [dataprocessing.outFormat('pdf'), dataprocessing.to(3)],
  );
  console.log('Local split zip written to examples/output/EmployeeSalesSummary-split.zip');

  // Cloud split into separate files.
  await ensureFolder(client, FOLDER);
  await ensureFolder(client, OUT_FOLDER);
  await client.uploadFile(`${FOLDER}/${NAME}`, dataPath(NAME));
  const response = await dataprocessing.splitRemoteSpreadsheet(
    client,
    new WorkbookRef(NAME, FOLDER),
    OUT_FOLDER,
    [dataprocessing.outFormat('pdf'), dataprocessing.to(3)],
  );
  console.log('Cloud split result:', JSON.stringify(response.getJson(), null, 2));
});
