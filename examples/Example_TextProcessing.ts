// <copyright company="Aspose" file="Example_TextProcessing.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Text replacement on local and cloud workbooks with the searcher facade.
 *
 * Run from this directory:
 *   node Example_TextProcessing.js
 */
import { writeFileSync } from 'node:fs';

import {
  FilePathSink,
  FilePathSource,
  searcher,
  WorkbookRef,
} from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, ensureFolder, outputPath, run } from './_common.js';

const FOLDER = 'NodeSDKExamples';
const NAME = 'BookText.xlsx';

run(async () => {
  const client = clientFromEnv();

  // Local: replace "Bike" with "Cycling" and write the updated workbook.
  await searcher.replace(
    client,
    new FilePathSource(dataPath(NAME)),
    new FilePathSink(outputPath('BookText-replaced.xlsx')),
    'Bike',
    'Cycling',
  );
  console.log('Local replacement written to examples/output/BookText-replaced.xlsx');

  // Cloud: replace in a workbook stored in Cells Cloud, then download it.
  await ensureFolder(client, FOLDER);
  await client.uploadFile(`${FOLDER}/${NAME}`, dataPath(NAME));
  await searcher.replaceWorkbook(
    client,
    new WorkbookRef(NAME, FOLDER),
    'Bike',
    'Cycling',
  );
  const updated = await client.downloadFile(`${FOLDER}/${NAME}`);
  const output = outputPath('BookText-cloud-replaced.xlsx');
  writeFileSync(output, updated.toBytes());
  console.log(`Cloud replacement downloaded to ${output}`);
});
