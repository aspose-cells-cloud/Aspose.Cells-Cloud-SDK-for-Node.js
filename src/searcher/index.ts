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
 * Find-and-replace facades for local and cloud spreadsheets (v4.0 API).
 *
 * Search operations return `TextItem[]` decoded from the response body's
 * `TextItems[]` entries (`Content`, `Worksheet`, `Position`).
 */

import SearchSpreadsheetContentRequest from '../request/search_spreadsheet_content_request.js';
import ReplaceSpreadsheetContentRequest from '../request/replace_spreadsheet_content_request.js';
import SearchContentInRemoteWorksheetRequest from '../request/search_content_in_remote_worksheet_request.js';
import SearchContentInRemoteRangeRequest from '../request/search_content_in_remote_range_request.js';
import ReplaceContentInRemoteSpreadsheetRequest from '../request/replace_content_in_remote_spreadsheet_request.js';
import ReplaceContentInRemoteWorksheetRequest from '../request/replace_content_in_remote_worksheet_request.js';
import ReplaceContentInRemoteRangeRequest from '../request/replace_content_in_remote_range_request.js';
import { applyOptions, commonParameter, queryParameter, queryParameters, raw } from '../options.js';
import {
  doChecked,
  readSource,
  requireString,
  responseBytes,
  responseJson,
  splitWorkbookRef,
  workbookParams,
  writeSink,
} from '../sdkutil.js';

/**
 * A single text match returned by the search endpoints.
 */
export class TextItem {
  text: string;
  worksheet: string;
  position: string;

  /**
   * @param {string} text
   * @param {string} [worksheet]
   * @param {string} [position]
   */
  constructor(text: string, worksheet = '', position = '') {
    /** @type {string} */
    this.text = text;
    /** @type {string} */
    this.worksheet = worksheet;
    /** @type {string} */
    this.position = position;
  }
}

// --- Options --------------------------------------------------------------

/** Scopes the search or replace to one worksheet. */
export function worksheet(value) {
  return commonParameter('worksheet', value);
}

/** Scopes the search or replace to a cell range (A1 style). */
export function cellArea(value) {
  return commonParameter('cellArea', value);
}

/** Requests a case-insensitive search. */
export function ignoringCase(value) {
  return commonParameter('ignoringCase', value);
}

/** Sets the workbook open password. */
export function password(value) {
  return commonParameter('password', value);
}

/** Sets the region. */
export function region(value) {
  return commonParameter('region', value);
}

/** Sets the cloud folder that contains the workbook. */
export function folder(value) {
  return commonParameter('folder', value);
}

/** Sets the cloud storage name. */
export function storageName(value) {
  return commonParameter('storageName', value);
}

export { applyOptions, commonParameter, queryParameter, queryParameters, raw };

// --- Decoding -------------------------------------------------------------

function decodeTextItems(response) {
  const payload = responseJson(response) || {};
  const items = Array.isArray(payload.TextItems) ? payload.TextItems : [];
  return items.map((item) => new TextItem(
    item.Content || '',
    item.Worksheet || '',
    item.Position || '',
  ));
}

// --- Local operations -----------------------------------------------------

/**
 * Searches a local spreadsheet for `text` within `worksheet`.
 * @returns {Promise<TextItem[]>}
 */
export async function search(client, src, worksheet_, text, options = undefined) {
  requireString(worksheet_, 'worksheet');
  requireString(text, 'text');
  const data = await readSource(src);

  const request = new SearchSpreadsheetContentRequest(text, data);
  applyOptions(request, commonParameter('worksheet', worksheet_));
  applyOptions(request, options);

  const response = await doChecked(client, request);
  return decodeTextItems(response);
}

/** Replaces text in a local spreadsheet and writes the result to `sink`. */
export async function replace(client, src, sink, oldValue, newValue, options = undefined) {
  const data = await readSource(src);
  const request = new ReplaceSpreadsheetContentRequest(newValue, oldValue, data);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

// --- Cloud operations -----------------------------------------------------

/** Searches text in a worksheet of a cloud workbook. */
export async function searchWorksheet(client, ref, worksheet_, text, options = undefined) {
  const { name, folder, storageName } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(worksheet_, 'worksheet');
  requireString(text, 'text');

  const request = new SearchContentInRemoteWorksheetRequest(name, text, worksheet_);
  applyOptions(request, workbookParams(folder, storageName));
  applyOptions(request, options);

  const response = await doChecked(client, request);
  return decodeTextItems(response);
}

/** Searches text in a cell range of a cloud worksheet. */
export async function searchRange(client, ref, worksheet_, cellArea_, text, options = undefined) {
  const { name, folder, storageName } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(worksheet_, 'worksheet');
  requireString(cellArea_, 'cell area');
  requireString(text, 'text');

  const request = new SearchContentInRemoteRangeRequest(cellArea_, name, text, worksheet_);
  applyOptions(request, workbookParams(folder, storageName));
  applyOptions(request, options);

  const response = await doChecked(client, request);
  return decodeTextItems(response);
}

/** Replaces text in a cloud workbook in place. */
export async function replaceWorkbook(client, ref, oldValue, newValue, options = undefined) {
  const { name, folder, storageName } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(oldValue, 'old value');
  requireString(newValue, 'new value');

  const request = new ReplaceContentInRemoteSpreadsheetRequest(name, newValue, oldValue);
  applyOptions(request, workbookParams(folder, storageName));
  applyOptions(request, options);
  await doChecked(client, request);
}

/** Replaces text in a worksheet of a cloud workbook in place. */
export async function replaceWorksheet(client, ref, worksheet_, oldValue, newValue, options = undefined) {
  const { name, folder, storageName } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(worksheet_, 'worksheet');
  requireString(oldValue, 'old value');
  requireString(newValue, 'new value');

  const request = new ReplaceContentInRemoteWorksheetRequest(name, newValue, oldValue, worksheet_);
  applyOptions(request, workbookParams(folder, storageName));
  applyOptions(request, options);
  await doChecked(client, request);
}

/** Replaces text in a cell range of a cloud worksheet in place. */
export async function replaceRange(client, ref, worksheet_, cellArea_, oldValue, newValue, options = undefined) {
  const { name, folder, storageName } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(worksheet_, 'worksheet');
  requireString(cellArea_, 'cell area');
  requireString(oldValue, 'old value');
  requireString(newValue, 'new value');

  const request = new ReplaceContentInRemoteRangeRequest(
    cellArea_, name, newValue, oldValue, worksheet_);
  applyOptions(request, workbookParams(folder, storageName));
  applyOptions(request, options);
  await doChecked(client, request);
}
