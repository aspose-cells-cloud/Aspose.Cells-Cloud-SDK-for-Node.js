// <copyright company="Aspose" file="Example_Reporting.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Reporting facade examples: math calculation over a local workbook.
 * The reporting namespace also exposes aggregateByColor, calculateFormula,
 * categorizeSpreadsheet, reportAnalysis and summarize.
 *
 * Run from this directory:
 *   node Example_Reporting.js
 */
import { writeFileSync } from 'node:fs';

import { FilePathSource, reporting } from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, outputPath, run } from './_common.js';

run(async () => {
  const client = clientFromEnv();

  // mathCalculate returns the updated workbook bytes (an xlsx file), so save
  // the response instead of trying to parse it as JSON.
  const response = await reporting.mathCalculate(
    client,
    new FilePathSource(dataPath('EmployeeSalesSummary.xlsx')),
    'Add',
    10,
  );
  const output = outputPath('EmployeeSalesSummary-math.xlsx');
  const bytes = response.toBytes();
  writeFileSync(output, bytes);
  console.log(`mathCalculate applied; wrote ${bytes.length} bytes to ${output}`);
});
