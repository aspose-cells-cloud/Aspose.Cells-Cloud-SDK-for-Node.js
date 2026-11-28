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
 * Worksheet-management facades for local spreadsheets (v4.0 API).
 *
 * The v4.0 API exposes worksheet editing as local-multipart operations: the
 * spreadsheet is uploaded, the server applies the edit and returns the
 * updated workbook bytes, which are written to the sink.
 */

import AddWorksheetToSpreadsheetRequest from '../request/add_worksheet_to_spreadsheet_request.js';
import DeleteWorksheetFromSpreadsheetRequest from '../request/delete_worksheet_from_spreadsheet_request.js';
import RenameWorksheetInSpreadsheetRequest from '../request/rename_worksheet_in_spreadsheet_request.js';
import MoveWorksheetInSpreadsheetRequest from '../request/move_worksheet_in_spreadsheet_request.js';
import GetWorksheetsWithLocalSpreadsheetRequest from '../request/get_worksheets_with_local_spreadsheet_request.js';
import CreateSpreadsheetRequest from '../request/create_spreadsheet_request.js';
import { applyOptions, commonParameter, queryParameter, queryParameters, raw } from '../options.js';
import {
  doChecked,
  readSource,
  requireString,
  responseBytes,
  responseJson,
  writeSink,
} from '../sdkutil.js';

/**
 * One worksheet returned by {@link listWorksheets}.
 */
export class Worksheet {
  name: string;
  type: string;

  /**
   * @param {string} name
   * @param {string} [type]
   */
  constructor(name, type = '') {
    /** @type {string} */
    this.name = name;
    /** @type {string} */
    this.type = type;
  }
}

// --- Options --------------------------------------------------------------

/** Sets the insert position of a new worksheet. */
export function position(value) {
  return commonParameter('position', value);
}

/** Sets the sheet type for a new worksheet (e.g. `Worksheet`). */
export function sheetType(value) {
  return commonParameter('sheetType', value);
}

/** Initializes a new workbook from a cloud template file path. */
export function template(value) {
  return commonParameter('template', value);
}

/** Sets the output format of a created workbook. */
export function format(value) {
  return commonParameter('format', value);
}

/** Writes the edited workbook to this cloud path. */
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

/**
 * Adds a worksheet and writes the updated workbook to `sink`.
 * Position the sheet with {@link position}.
 */
export async function addWorksheet(client, src, sink, sheetName, options = undefined) {
  requireString(sheetName, 'sheet name');
  const data = await readSource(src);
  const request = new AddWorksheetToSpreadsheetRequest(data);
  applyOptions(request, commonParameter('sheetName', sheetName));
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/** Deletes a worksheet and writes the updated workbook to `sink`. */
export async function deleteWorksheet(client, src, sink, sheetName, options = undefined) {
  requireString(sheetName, 'sheet name');
  const data = await readSource(src);
  const request = new DeleteWorksheetFromSpreadsheetRequest(sheetName, data);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/** Renames a worksheet and writes the updated workbook to `sink`. */
export async function renameWorksheet(client, src, sink, oldName, newName, options = undefined) {
  requireString(oldName, 'old sheet name');
  requireString(newName, 'new sheet name');
  const data = await readSource(src);
  const request = new RenameWorksheetInSpreadsheetRequest(oldName, data, newName);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/**
 * Moves a worksheet to a zero-based position in the updated workbook and
 * writes the result to `sink`.
 */
export async function moveWorksheet(client, src, sink, worksheet, position_, options = undefined) {
  requireString(worksheet, 'worksheet name');
  if (!Number.isInteger(position_)) {
    throw new TypeError('position must be an integer');
  }
  const data = await readSource(src);
  const request = new MoveWorksheetInSpreadsheetRequest(position_, data, worksheet);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/**
 * Returns the worksheets of a local spreadsheet.
 *
 * Response items use the wire names `WorksheetName` and `SheetType`.
 * @returns {Promise<Worksheet[]>}
 */
export async function listWorksheets(client, src, options = undefined) {
  const data = await readSource(src);
  const request = new GetWorksheetsWithLocalSpreadsheetRequest(data);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  const payload = responseJson(response);
  const items = Array.isArray(payload)
    ? payload
    : (payload && Array.isArray(payload.Worksheets) ? payload.Worksheets : []);
  return items.map((item) => new Worksheet(
    item.WorksheetName || '',
    item.SheetType || '',
  ));
}

/**
 * Creates a new workbook and writes it to `sink`.
 * Initialize it from a cloud template with {@link template}.
 */
export async function createSpreadsheet(client, sink, options = undefined) {
  const request = new CreateSpreadsheetRequest();
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}
