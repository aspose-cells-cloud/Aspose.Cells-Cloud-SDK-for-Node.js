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
 * Public entry point for the Aspose.Cells Cloud SDK for Node.js.
 *
 *   import { CellsCloudClient, Configuration, SDKError } from 'aspose-cells-cloud';
 *   import { Font, ExportWorksheetAsFormatRequest } from 'aspose-cells-cloud';
 *
 * Every generated model (src/model/) and request class (src/request/) is
 * re-exported here; they can also be imported by deep path:
 *
 *   import ExportWorksheetAsFormatRequest from 'aspose-cells-cloud/src/request/export_worksheet_as_format_request.js';
 *   import Font from 'aspose-cells-cloud/src/model/font.js';
 */

export { default as CellsCloudClient } from './cells-cloud-client.js';
export { default as Configuration } from './configuration.js';
export { default as ModelBase } from './model-base.js';
export { default as RequestOption, toJSONValue } from './request-option.js';
export { default as RichResponse } from './rich-response.js';
export { default as SDKError } from './sdk-error.js';
export { API_VERSION, SDK_VERSION } from './version.js';

// Generated code (produced by generate_node_sdk_models.py and
// generate_node_sdk_requests.py; both directories exist after generation).
export * from './model/index.js';
export * from './request/index.js';

// Hand-written convenience facade groups (see the Go reference packages).
// Each group is exported as a namespace to avoid collisions between option
// helpers that share a name (e.g. `password` and `worksheet`).
export * as converter from './converter/index.js';
export * as datacleansing from './datacleansing/index.js';
export * as dataprocessing from './dataprocessing/index.js';
export * as datasource from './datasource/index.js';
export * as editor from './editor/index.js';
export * as reporting from './reporting/index.js';
export * as searcher from './searcher/index.js';

// Workbook value type and data plumbing are also exported flat for
// convenience; their names do not collide with generated models/requests.
export { WorkbookRef, newWorkbookRef } from './workbook-ref.js';
export {
  DataSource,
  DataSink,
  FilePathSource,
  BytesSource,
  ReaderSource,
  FilePathSink,
  BytesSink,
  StreamSink,
  UrlPathSink,
} from './datasource/index.js';
