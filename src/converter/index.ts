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
 * Spreadsheet conversion and export facades.
 *
 * Example:
 *
 *   import { CellsCloudClient, converter, BytesSink, BytesSource } from 'aspose-cells-cloud';
 *
 *   const client = new CellsCloudClient(clientId, clientSecret);
 *   const sink = new BytesSink();
 *   await converter.convert(client, new BytesSource(xlsxBytes), sink,
 *     converter.FORMAT_PDF, [converter.password('secret')]);
 */

import ExportSpreadsheetAsFormatRequest from '../request/export_spreadsheet_as_format_request.js';
import ExportWorksheetAsFormatRequest from '../request/export_worksheet_as_format_request.js';
import ConvertSpreadsheetRequest from '../request/convert_spreadsheet_request.js';
import { applyOptions, commonParameter, queryParameter, queryParameters, raw } from '../options.js';
import { saveOptions as _saveOptions } from '../options.js';
import {
  doChecked,
  readSource,
  requireString,
  responseBytes,
  splitWorkbookRef,
  workbookParams,
  writeSink,
} from '../sdkutil.js';

// --- Target formats -------------------------------------------------------
export const FORMAT_XLSX = 'xlsx';
export const FORMAT_XLS = 'xls';
export const FORMAT_XLSB = 'xlsb';
export const FORMAT_ODS = 'ods';
export const FORMAT_PDF = 'pdf';
export const FORMAT_CSV = 'csv';
export const FORMAT_TSV = 'tsv';
export const FORMAT_JSON = 'json';
export const FORMAT_HTML = 'html';
export const FORMAT_XML = 'xml';
export const FORMAT_MD = 'md';
export const FORMAT_SVG = 'svg';
export const FORMAT_PNG = 'png';
export const FORMAT_JPEG = 'jpeg';
export const FORMAT_DOCX = 'docx';
export const FORMAT_PPTX = 'pptx';
export const FORMAT_SQL = 'sql';
export const FORMAT_TXT = 'txt';

// --- Options --------------------------------------------------------------

/** Sets the workbook open password. */
export function password(value) {
  return commonParameter('password', value);
}

/** Sets the region. */
export function region(value) {
  return commonParameter('region', value);
}

/** Sets the location of the fonts used for conversion. */
export function fontsLocation(value) {
  return commonParameter('FontsLocation', value);
}

/** Writes the output file to this cloud path instead of returning it. */
export function outPath(value) {
  return commonParameter('outPath', value);
}

/** Sets the cloud storage name for the output file. */
export function outStorageName(value) {
  return commonParameter('outStorageName', value);
}

/** Sets the cloud storage name that contains the workbook. */
export function storageName(value) {
  return commonParameter('storageName', value);
}

/** Sets the cloud folder that contains the workbook. */
export function folder(value) {
  return commonParameter('folder', value);
}

/** Fits rows automatically before conversion. */
export function autoRowsFit(value) {
  return commonParameter('AutoRowsFit', value);
}

/** Fits columns automatically before conversion. */
export function autoColumnsFit(value) {
  return commonParameter('AutoColumnsFit', value);
}

/** Checks the Excel restriction before conversion. */
export function checkExcelRestriction(value) {
  return commonParameter('checkExcelRestriction', value);
}

/** Fits each worksheet onto one page for PDF output. */
export function onePagePerSheet(value) {
  return commonParameter('onePagePerSheet', value);
}

/** Attaches a SaveOptions model or mapping to the request. */
export function saveOptions(value) {
  return _saveOptions(value);
}

export { applyOptions, commonParameter, queryParameter, queryParameters, raw };

// --- Operations -----------------------------------------------------------

/**
 * Converts a local spreadsheet to `format` and writes the result to `sink`.
 *
 * Uses `PUT /v4.0/cells/convert/spreadsheet`.
 * @param {*} client
 * @param {*} src  DataSource / path / Buffer / Blob / stream.
 * @param {*} sink  DataSink / path / writable stream.
 * @param {string} format  Target format (see FORMAT_*).
 * @param {*} [options]
 * @returns {Promise<void>}
 */
export async function convert(client, src, sink, format, options = undefined) {
  requireString(format, 'format');
  const data = await readSource(src);
  const request = new ConvertSpreadsheetRequest(format, data);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

export function convertToPdf(client, src, sink, options = undefined) {
  return convert(client, src, sink, FORMAT_PDF, options);
}

export function convertToCsv(client, src, sink, options = undefined) {
  return convert(client, src, sink, FORMAT_CSV, options);
}

export function convertToJson(client, src, sink, options = undefined) {
  return convert(client, src, sink, FORMAT_JSON, options);
}

export function convertToHtml(client, src, sink, options = undefined) {
  return convert(client, src, sink, FORMAT_HTML, options);
}

export function convertToXlsx(client, src, sink, options = undefined) {
  return convert(client, src, sink, FORMAT_XLSX, options);
}

export function convertToPng(client, src, sink, options = undefined) {
  return convert(client, src, sink, FORMAT_PNG, options);
}

export function convertToDocx(client, src, sink, options = undefined) {
  return convert(client, src, sink, FORMAT_DOCX, options);
}

export function convertToSql(client, src, sink, options = undefined) {
  return convert(client, src, sink, FORMAT_SQL, options);
}

/**
 * Exports a cloud workbook to `format` and writes the result to `sink`.
 *
 * `ref` is a WorkbookRef or a cloud file name.
 * Uses `GET /v4.0/cells/{name}`.
 * @returns {Promise<void>}
 */
export async function workbook(client, ref, sink, format, options = undefined) {
  const { name, folder: cloudFolder, storageName: cloudStorage } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(format, 'format');

  const request = new ExportSpreadsheetAsFormatRequest(format, name);
  applyOptions(request, workbookParams(cloudFolder, cloudStorage));
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/**
 * Exports one worksheet of a cloud workbook to `format`.
 *
 * Uses `GET /v4.0/cells/{name}/worksheets/{worksheet}`.
 * @returns {Promise<void>}
 */
export async function worksheet(client, ref, worksheetName, sink, format, options = undefined) {
  const { name, folder: cloudFolder, storageName: cloudStorage } = splitWorkbookRef(ref);
  requireString(name, 'workbook name');
  requireString(worksheetName, 'worksheet name');
  requireString(format, 'format');

  const request = new ExportWorksheetAsFormatRequest(format, name, worksheetName);
  applyOptions(request, workbookParams(cloudFolder, cloudStorage));
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

// Aliases matching the operation names used by the Go facade.
export const workbookExport = workbook;
export const worksheetExport = worksheet;
