// <copyright company="Aspose" file="Example_Protection.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>

/**
 * Protect and unprotect a cloud workbook with generated request classes.
 *
 * Run from this directory:
 *   node Example_Protection.js
 */
import {
  DeleteUnProtectWorkbookRequest,
  PostProtectWorkbookRequest,
  ProtectWorkbookRequest,
  Protection,
} from 'aspose-cells-cloud';

import { clientFromEnv, dataPath, ensureFolder, run } from './_common.js';

const FOLDER = 'NodeSDKExamples';
const NAME = 'Book1.xlsx';
const PASSWORD = 'ExampleSecret123!';

run(async () => {
  const client = clientFromEnv();
  await ensureFolder(client, FOLDER);
  await client.uploadFile(`${FOLDER}/${NAME}`, dataPath(NAME));

  const protect = new PostProtectWorkbookRequest(
    NAME,
    new ProtectWorkbookRequest({
      // ProtectAllSheets/ProtectCurrentSheet take a Protection object, not a
      // boolean. ProtectWorkbookStructure is a string enum.
      protectAllSheets: new Protection({
        password: PASSWORD,
        allowSelectingLockedCell: true,
        allowSelectingUnlockedCell: true,
      }),
      protectWorkbookStructure: 'All',
      encryptWithPassword: PASSWORD,
    }),
    { folder: FOLDER },
  );
  await client.do(protect);
  console.log('Protected all sheets and the workbook structure.');

  const unprotect = new DeleteUnProtectWorkbookRequest(NAME, PASSWORD, {
    folder: FOLDER,
  });
  await client.do(unprotect);
  console.log('Removed the workbook protection.');
});
