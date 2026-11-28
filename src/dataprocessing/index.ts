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
 * Data-processing facades: import, merge and split spreadsheets.
 */

import ImportXMLDataIntoSpreadsheetRequest from '../request/import_xml_data_into_spreadsheet_request.js';
import ImportJSONDataIntoSpreadsheetRequest from '../request/import_json_data_into_spreadsheet_request.js';
import ImportCSVDataIntoSpreadsheetRequest from '../request/import_csv_data_into_spreadsheet_request.js';
import ImportDataIntoSpreadsheetRequest from '../request/import_data_into_spreadsheet_request.js';
import MergeSpreadsheetsRequest from '../request/merge_spreadsheets_request.js';
import MergeRemoteSpreadsheetRequest from '../request/merge_remote_spreadsheet_request.js';
import SplitSpreadsheetRequest from '../request/split_spreadsheet_request.js';
import SplitRemoteSpreadsheetRequest from '../request/split_remote_spreadsheet_request.js';
import { applyOptions, commonParameter, queryParameter, queryParameters, raw } from '../options.js';
import {
  doChecked,
  readSource,
  requireString,
  responseBytes,
  splitWorkbookRef,
  workbookParams,
  writeSink,
} from '../sdkutil.js';

// --- Options --------------------------------------------------------------

/** Inserts data instead of overwriting the target cells. */
export function insert(value) {
  return commonParameter('insert', value);
}

/** Converts imported numeric strings to numeric cell values. */
export function convertNumericData(value) {
  return commonParameter('convertNumericData', value);
}

/** Sets the column delimiter for CSV imports (default `,`). */
export function splitter(value) {
  return commonParameter('splitter', value);
}

/** Sets the target format of merged or split output. */
export function outFormat(value) {
  return commonParameter('outFormat', value);
}

/** Merges all worksheets into a single sheet. */
export function mergeInOneSheet(value) {
  return commonParameter('mergeInOneSheet', value);
}

/** Starts a split at the given zero-based worksheet index. */
export function from_(value) {
  return commonParameter('from', value);
}

/** Ends a split at the given zero-based worksheet index. */
export function to(value) {
  return commonParameter('to', value);
}

/** Sets the fonts location used for merge/split output. */
export function fontsLocation(value) {
  return commonParameter('fontsLocation', value);
}

/** Writes the output to this cloud path instead of returning it. */
export function outPath(value) {
  return commonParameter('outPath', value);
}

/** Sets the cloud storage name for the output file. */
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

// --- Import ---------------------------------------------------------------

async function importInto(client, RequestClass, datafile, template, sink,
  worksheet, startcell, options) {
  requireString(worksheet, 'worksheet');
  requireString(startcell, 'start cell');

  const data = await readSource(datafile);
  const templateData = await readSource(template);

  const request = new RequestClass(data, templateData, startcell, worksheet);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/** Imports XML data into a template spreadsheet at `worksheet`/`startcell`. */
export function importXml(client, datafile, template, sink, worksheet, startcell, options = undefined) {
  return importInto(client, ImportXMLDataIntoSpreadsheetRequest, datafile, template,
    sink, worksheet, startcell, options);
}

/** Imports JSON data into a template spreadsheet at `worksheet`/`startcell`. */
export function importJson(client, datafile, template, sink, worksheet, startcell, options = undefined) {
  return importInto(client, ImportJSONDataIntoSpreadsheetRequest, datafile, template,
    sink, worksheet, startcell, options);
}

/** Imports CSV data into a template spreadsheet at `worksheet`/`startcell`. */
export function importCsv(client, datafile, template, sink, worksheet, startcell, options = undefined) {
  return importInto(client, ImportCSVDataIntoSpreadsheetRequest, datafile, template,
    sink, worksheet, startcell, options);
}

/** Imports data whose format the server infers into a template spreadsheet. */
export function importData(client, datafile, template, sink, worksheet, startcell, options = undefined) {
  return importInto(client, ImportDataIntoSpreadsheetRequest, datafile, template,
    sink, worksheet, startcell, options);
}

// --- Merge / split --------------------------------------------------------

/**
 * Merges the worksheets of a local spreadsheet into one output workbook.
 * Set the target format with {@link outFormat}.
 */
export async function mergeSpreadsheet(client, src, sink, options = undefined) {
  const data = await readSource(src);
  const request = new MergeSpreadsheetsRequest(data);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/**
 * Merges a cloud spreadsheet into another cloud workbook.
 * Set the target format with {@link outFormat}.
 */
export async function mergeRemoteSpreadsheet(client, ref, mergedSpreadsheet, sink, options = undefined) {
  const { name, folder, storageName } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(mergedSpreadsheet, 'merged spreadsheet name');

  const request = new MergeRemoteSpreadsheetRequest(mergedSpreadsheet, name);
  applyOptions(request, workbookParams(folder, storageName));
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/**
 * Splits a local spreadsheet by worksheets.
 * Set the target format with {@link outFormat}; scope the split with
 * {@link from_} and {@link to}.
 */
export async function splitSpreadsheet(client, src, sink, options = undefined) {
  const data = await readSource(src);
  const request = new SplitSpreadsheetRequest(data);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/**
 * Splits a cloud spreadsheet into files written under `outPath`.
 * Returns the rich response so the caller can inspect the resulting file list.
 */
export async function splitRemoteSpreadsheet(client, ref, outPath, options = undefined) {
  const { name, folder, storageName } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(outPath, 'out path');

  const request = new SplitRemoteSpreadsheetRequest(name);
  applyOptions(request, workbookParams(folder, storageName));
  applyOptions(request, commonParameter('outPath', outPath));
  applyOptions(request, options);

  return doChecked(client, request);
}
