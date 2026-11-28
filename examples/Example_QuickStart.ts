// <copyright company="Aspose" file="Example_QuickStart.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Quick start: convert a local spreadsheet to PDF with the converter facade.
 *
 * Run from this directory:
 *   node Example_QuickStart.js
 */
import { converter, FilePathSink, FilePathSource } from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, outputPath, run } from './_common.js';

run(async () => {
  const client = clientFromEnv();
  const output = outputPath('EmployeeSalesSummary.pdf');

  await converter.convert(
    client,
    new FilePathSource(dataPath('EmployeeSalesSummary.xlsx')),
    new FilePathSink(output),
    converter.FORMAT_PDF,
    [converter.onePagePerSheet(true)],
  );

  console.log(`Converted EmployeeSalesSummary.xlsx to ${output}`);
});
