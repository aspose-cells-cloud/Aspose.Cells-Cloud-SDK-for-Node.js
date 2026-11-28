// <copyright company="Aspose" file="Example_MergeExcelFiles.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Merge examples:
 * - local: merge the worksheets of one workbook into a consolidated workbook,
 * - cloud: merge one cloud workbook into another in place.
 *
 * Run from this directory:
 *   node Example_MergeExcelFiles.js
 */
import { writeFileSync } from 'node:fs';

import {
  dataprocessing,
  FilePathSink,
  FilePathSource,
  PostWorkbooksMergeRequest,
} from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, ensureFolder, outputPath, run } from './_common.js';

const FOLDER = 'NodeSDKExamples';

run(async () => {
  const client = clientFromEnv();

  // Local: the v4 endpoint merges the worksheets of a single workbook.
  await dataprocessing.mergeSpreadsheet(
    client,
    new FilePathSource(dataPath('EmployeeSalesSummary.xlsx')),
    new FilePathSink(outputPath('EmployeeSalesSummary-merged.xlsx')),
    [dataprocessing.outFormat('xlsx')],
  );
  console.log('Local merge written to examples/output/EmployeeSalesSummary-merged.xlsx');

  // Cloud: BookText.xlsx is merged into Book1.xlsx in the same folder.
  await ensureFolder(client, FOLDER);
  const target = 'Book1.xlsx';
  for (const name of ['Book1.xlsx', 'BookText.xlsx']) {
    await client.uploadFile(`${FOLDER}/${name}`, dataPath(name));
  }
  await client.do(
    new PostWorkbooksMergeRequest(`${FOLDER}/BookText.xlsx`, target, {
      folder: FOLDER,
    }),
  );
  const merged = await client.downloadFile(`${FOLDER}/${target}`);
  const output = outputPath('Book1-merged.xlsx');
  writeFileSync(output, merged.toBytes());
  console.log(`Cloud merge written to ${output}`);
});
