// <copyright company="Aspose" file="Example_Management.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Workbook/worksheet management with the editor facade:
 * create a workbook, add a worksheet, rename it and list the sheets.
 *
 * Run from this directory:
 *   node Example_Management.js
 */
import { editor, FilePathSink, FilePathSource } from 'aspose-cells-cloud';

import { clientFromEnv, outputPath, run } from './_common.js';

run(async () => {
  const client = clientFromEnv();
  const created = outputPath('created.xlsx');
  const added = outputPath('created-with-summary.xlsx');
  const renamed = outputPath('created-renamed.xlsx');

  await editor.createSpreadsheet(client, new FilePathSink(created));
  console.log(`Created ${created}`);

  await editor.addWorksheet(
    client,
    new FilePathSource(created),
    new FilePathSink(added),
    'Summary',
    [editor.position(0)],
  );
  console.log(`Added worksheet "Summary" -> ${added}`);

  await editor.renameWorksheet(
    client,
    new FilePathSource(added),
    new FilePathSink(renamed),
    'Summary',
    'Overview',
  );
  console.log(`Renamed worksheet -> ${renamed}`);

  const sheets = await editor.listWorksheets(
    client,
    new FilePathSource(renamed),
  );
  console.log('Worksheets:', sheets.map((sheet) => `${sheet.name} (${sheet.type})`).join(', '));
});
