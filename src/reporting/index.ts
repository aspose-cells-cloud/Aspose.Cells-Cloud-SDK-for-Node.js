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
 * AI report-analysis and calculation facades (v4.0 API).
 *
 * Response-returning operations return the SDK's `RichResponse`; call
 * `toString()` for markdown/JSON text or `toBytes()` for binary output.
 */

import ReportAIAnalysisRequest from '../request/report_ai_analysis_request.js';
import SummarizeSpreadsheetRequest from '../request/summarize_spreadsheet_request.js';
import AggregateCellsByColorRequest from '../request/aggregate_cells_by_color_request.js';
import MathCalculateRequest from '../request/math_calculate_request.js';
import CalculationFormulaRequest from '../request/calculation_formula_request.js';
import CategorizeSpreadsheetRequest from '../request/categorize_spreadsheet_request.js';
import { applyOptions, commonParameter, queryParameter, raw } from '../options.js';
import {
  doChecked,
  readSource,
  requireString,
  responseBytes,
  writeSink,
} from '../sdkutil.js';

// --- Options --------------------------------------------------------------

/** Restricts an analysis/calculation to a worksheet. */
export function worksheet(value) {
  return commonParameter('worksheet', value);
}

/** Restricts an analysis/calculation to a cell range (A1 style). */
export function range(value) {
  return commonParameter('range', value);
}

/** Sets the aggregation/calculation operation (e.g. `count`, `sum`). */
export function operation(value) {
  return commonParameter('operation', value);
}

/** Sets the color position (e.g. `fill` or `font`). */
export function colorPosition(value) {
  return commonParameter('colorPosition', value);
}

/** Scopes an AI analysis/calculation to a worksheet by name. */
export function sheetName(value) {
  return commonParameter('sheetName', value);
}

/** Names the category column produced by categorize. */
export function newColumnName(value) {
  return commonParameter('newColumnName', value);
}

/** Sets the workbook open password. */
export function password(value) {
  return commonParameter('password', value);
}

/** Sets the region. */
export function region(value) {
  return commonParameter('region', value);
}

export { applyOptions, commonParameter, queryParameter, raw };

// --- Operations -----------------------------------------------------------

/**
 * Runs an AI report analysis and returns the rich response (markdown text).
 * @returns {Promise<import('../rich-response.js').default>}
 */
export async function reportAnalysis(client, src, options = undefined) {
  const data = await readSource(src);
  const request = new ReportAIAnalysisRequest(data);
  applyOptions(request, options);
  return doChecked(client, request);
}

/** Generates an AI summary and writes the markdown text to `sink`. */
export async function summarize(client, src, sink, options = undefined) {
  const data = await readSource(src);
  const request = new SummarizeSpreadsheetRequest(data);
  applyOptions(request, options);

  const response = await doChecked(client, request);
  await writeSink(sink, responseBytes(response));
}

/** Aggregates cells by color and returns the rich response. */
export async function aggregateByColor(client, src, options = undefined) {
  const data = await readSource(src);
  const request = new AggregateCellsByColorRequest(data);
  applyOptions(request, options);
  return doChecked(client, request);
}

/**
 * Runs a math calculation over `value` and returns the rich response.
 * `operation` is `Add`, `Minus`, `Multiply`, `Divide` or `Percentage`.
 */
export async function mathCalculate(client, src, operation_, value, options = undefined) {
  requireString(operation_, 'operation');
  const data = await readSource(src);
  const request = new MathCalculateRequest(operation_, data, value);
  applyOptions(request, options);
  return doChecked(client, request);
}

/** Evaluates a formula against a worksheet and returns the rich response. */
export async function calculateFormula(client, src, worksheet_, formula, options = undefined) {
  requireString(worksheet_, 'worksheet');
  requireString(formula, 'formula');
  const data = await readSource(src);
  const request = new CalculationFormulaRequest(formula, data, worksheet_);
  applyOptions(request, options);
  return doChecked(client, request);
}

/**
 * Classifies a column into logical groups and returns the rich response.
 */
export async function categorizeSpreadsheet(client, src, targetColumn, options = undefined) {
  requireString(targetColumn, 'target column');
  const data = await readSource(src);
  const request = new CategorizeSpreadsheetRequest(data, targetColumn);
  applyOptions(request, options);
  return doChecked(client, request);
}
