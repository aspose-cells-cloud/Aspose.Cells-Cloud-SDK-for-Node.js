// <copyright company="Aspose" file="Example_ConvertExcel.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Conversion examples:
 * - local file to PDF / CSV (one step, result written locally),
 * - cloud workbook and worksheet export.
 *
 * Run from this directory:
 *   node Example_ConvertExcel.js
 */
import {
  converter,
  FilePathSink,
  FilePathSource,
  WorkbookRef,
} from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, ensureFolder, outputPath, run } from './_common.js';

const FOLDER = 'NodeSDKExamples';
const NAME = 'EmployeeSalesSummary.xlsx';

run(async () => {
  const client = clientFromEnv();
  const source = () => new FilePathSource(dataPath(NAME));

  // Local: xlsx -> pdf
  await converter.convert(
    client,
    source(),
    new FilePathSink(outputPath('EmployeeSalesSummary.pdf')),
    converter.FORMAT_PDF,
  );

  // Local: xlsx -> csv
  await converter.convert(
    client,
    source(),
    new FilePathSink(outputPath('EmployeeSalesSummary.csv')),
    converter.FORMAT_CSV,
  );

  // Cloud: upload, then export the whole workbook and one worksheet.
  await ensureFolder(client, FOLDER);
  const remote = `${FOLDER}/${NAME}`;
  await client.uploadFile(remote, dataPath(NAME));
  const ref = new WorkbookRef(NAME, FOLDER);

  await converter.workbook(
    client,
    ref,
    new FilePathSink(outputPath('EmployeeSalesSummary-cloud.pdf')),
    converter.FORMAT_PDF,
  );
  await converter.worksheet(
    client,
    ref,
    'Sales',
    new FilePathSink(outputPath('EmployeeSalesSummary-Sales.pdf')),
    converter.FORMAT_PDF,
  );

  console.log('Local PDF/CSV and cloud workbook/worksheet exports written to examples/output/.');
});
