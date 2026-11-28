// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="index.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>
// <summary>
//   Permission is hereby granted, free of charge, to any person obtaining a copy
//  of this software and associated documentation files (the "Software"), to deal
//  in the Software without restriction, including without limitation the rights
//  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
//  copies of the Software, and to permit persons to whom the Software is
//  furnished to do so, subject to the following conditions:
// 
//  The above copyright notice and this permission notice shall be included in all
//  copies or substantial portions of the Software.
// 
//  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
//  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
//  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
//  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
//  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
//  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
//  SOFTWARE.
// </summary>
// --------------------------------------------------------------------------------------------------------------------

/**
 * Data-cleansing facades: remove blank rows, columns, sheets and duplicates.
 * Local spreadsheet in, cleaned workbook out.
 */

import RemoveSpreadsheetBlankRowsRequest from '../request/remove_spreadsheet_blank_rows_request.js';
import RemoveSpreadsheetBlankColumnsRequest from '../request/remove_spreadsheet_blank_columns_request.js';
import RemoveSpreadsheetBlankWorksheetsRequest from '../request/remove_spreadsheet_blank_worksheets_request.js';
import RemoveDuplicatesRequest from '../request/remove_duplicates_request.js';
import { applyOptions, commonParameter, queryParameter, queryParameters, raw } from '../options.js';
import { doChecked, readSource, responseBytes, writeSink } from '../sdkutil.js';

// --- Options --------------------------------------------------------------

/** Scopes duplicate removal to one worksheet. */
export function worksheet(value) {
  return commonParameter('worksheet', value);
}

/** Scopes duplicate removal to one cell range (A1 style, e.g. `A1:D20`). */
export function range(value) {
  return commonParameter('range', value);
}

/** Scopes duplicate removal to a named table. */
export function table(value) {
  return commonParameter('table', value);
}

/** Writes the cleaned workbook to this cloud path. */
export function outPath(value) {
  return commonParameter('outPath', value);
}

/** Sets the cloud storage name for the output workbook. */
export function outStorageName(value) {
  return commonParameter('outStorageName', value);
}

/** Sets the workbook open password. */
export function password(value) {
  return commonParameter('password', value);
}

/** Sets the region. */
export function region(value) {
  return commonParameter('region', value);
}

export { applyOptions, commonParameter, queryParameter, queryParameters, raw };

// --- Operations -----------------------------------------------------------

async function cleanse(client, src, sink, RequestClass, options) {
  const data = await readSource(src);
  const request = new RequestClass(data);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/** Removes blank rows and writes the cleaned workbook to `sink`. */
export function removeBlankRows(client, src, sink, options = undefined) {
  return cleanse(client, src, sink, RemoveSpreadsheetBlankRowsRequest, options);
}

/** Removes blank columns and writes the cleaned workbook to `sink`. */
export function removeBlankColumns(client, src, sink, options = undefined) {
  return cleanse(client, src, sink, RemoveSpreadsheetBlankColumnsRequest, options);
}

/** Removes blank worksheets and writes the cleaned workbook to `sink`. */
export function removeBlankWorksheets(client, src, sink, options = undefined) {
  return cleanse(client, src, sink, RemoveSpreadsheetBlankWorksheetsRequest, options);
}

/** Removes duplicate rows and writes the cleaned workbook to `sink`. */
export function removeDuplicates(client, src, sink, options = undefined) {
  return cleanse(client, src, sink, RemoveDuplicatesRequest, options);
}
