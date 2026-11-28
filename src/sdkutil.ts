// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="sdkutil.ts">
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
 * Shared execution, I/O and validation helpers for the facade packages.
 *
 * This module is an implementation detail.
 */

import { Buffer } from 'node:buffer';
import { readFile, writeFile } from 'node:fs/promises';

import SDKError from './sdk-error.js';
import WorkbookRef from './workbook-ref.js';
import { DataSink, DataSource } from './datasource/index.js';
import { commonParameter } from './options.js';

/**
 * Throws `TypeError` when a required string argument is missing.
 * @param {*} value
 * @param {string} label
 * @returns {string}
 */
export function requireString(value, label) {
  if (typeof value !== 'string' || value.length === 0) {
    throw new TypeError(`${label} is required`);
  }
  return value;
}

/**
 * Throws `TypeError` when a required argument is null/undefined.
 * @param {*} value
 * @param {string} label
 * @returns {*}
 */
export function requireValue(value, label) {
  if (value === null || value === undefined) {
    throw new TypeError(`${label} is required`);
  }
  return value;
}

/**
 * Executes a generated request, raising {@link SDKError} on non-2xx.
 *
 * `CellsCloudClient.do()` may return a `RichResponse` for every status (the
 * generated transport does not throw on 4xx in every SDK variant), so the
 * facade checks `statusCode` itself.
 * @param {*} client
 * @param {*} request
 * @returns {Promise<import('../rich-response.js').default>}
 */
export async function doChecked(client, request) {
  if (!client || typeof client.do !== 'function') {
    throw new TypeError('client is required');
  }
  const response = await client.do(request);
  const statusCode = response && typeof response.statusCode === 'number'
    ? response.statusCode
    : 0;
  if (statusCode < 200 || statusCode >= 300) {
    throw errorFromResponse(response, statusCode);
  }
  return response;
}

/**
 * Builds an {@link SDKError} from a rich response, reusing the server's
 * error description/code when the body carries them.
 * @param {*} response
 * @param {number} statusCode
 * @returns {SDKError}
 */
function errorFromResponse(response, statusCode) {
  let message = `Request failed with status code ${statusCode}`;
  let code = null;
  try {
    let parsed = null;
    if (response && typeof response.getJson === 'function') {
      parsed = response.getJson();
    } else if (response && response.body !== undefined) {
      parsed = JSON.parse(String(response.body));
    }
    if (parsed && parsed.error) {
      message = parsed.error.description || parsed.error.message || message;
      code = parsed.error.code ?? null;
    } else if (parsed && parsed.message) {
      message = parsed.message;
    }
  } catch {
    /* non-JSON error body: keep the generic message */
  }
  return new SDKError(message, statusCode, code);
}

/**
 * Returns a response body as bytes.
 * @param {*} response
 * @returns {Buffer}
 */
export function responseBytes(response) {
  if (response && typeof response.toBytes === 'function') {
    const bytes = response.toBytes();
    return Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes);
  }
  if (Buffer.isBuffer(response)) {
    return response;
  }
  if (response && Buffer.isBuffer(response.body)) {
    return response.body;
  }
  return Buffer.from(response && response.body !== undefined ? response.body : '');
}

/**
 * Decodes a response body as JSON (null for an empty body).
 * @param {*} response
 * @returns {*}
 */
export function responseJson(response) {
  if (response && typeof response.getJson === 'function') {
    return response.getJson();
  }
  let body = response && response.body !== undefined ? response.body : response;
  if (Buffer.isBuffer(body)) {
    body = body.toString('utf8');
  }
  if (typeof body !== 'string' || body.trim() === '') {
    return null;
  }
  return JSON.parse(body);
}

/**
 * Normalizes a DataSource / path / bytes / Blob / stream value to a Buffer.
 *
 * Ownership follows the Go/Python facades: a source the facade opened (a
 * file path) is closed after reading; a caller-supplied stream is read to the
 * end but never closed.
 * @param {*} source
 * @returns {Promise<Buffer>}
 */
export async function readSource(source) {
  requireValue(source, 'data source');
  if (source instanceof DataSource) {
    return Buffer.from(await source.read());
  }
  if (Buffer.isBuffer(source)) {
    return source;
  }
  if (source instanceof ArrayBuffer || ArrayBuffer.isView(source)) {
    if (source instanceof ArrayBuffer) {
      return Buffer.from(source);
    }
    const view = source as ArrayBufferView;
    return Buffer.from(view.buffer, view.byteOffset, view.byteLength);
  }
  if (typeof source === 'string' || source instanceof URL) {
    return readFile(source);
  }
  if (typeof Blob !== 'undefined' && source instanceof Blob) {
    return Buffer.from(await source.arrayBuffer());
  }
  if (typeof source[Symbol.asyncIterator] === 'function') {
    const chunks = [];
    for await (const chunk of source) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    return Buffer.concat(chunks);
  }
  if (typeof source.read === 'function') {
    const data = await source.read();
    return Buffer.isBuffer(data) ? data : Buffer.from(data);
  }
  throw new TypeError(
    `unsupported data source (${source === null ? 'null' : typeof source}); `
      + 'expected a path, Buffer/Blob/File, stream, or DataSource',
  );
}

/**
 * Writes bytes to a DataSink / path / writable stream.
 *
 * Caller-supplied writable streams are written but not ended.
 * @param {*} sink
 * @param {Buffer|Uint8Array|string} data
 * @returns {Promise<void>}
 */
export async function writeSink(sink, data) {
  requireValue(sink, 'data sink');
  const bytes = Buffer.isBuffer(data) ? data : Buffer.from(data);
  if (sink instanceof DataSink) {
    await sink.write(bytes);
    return;
  }
  if (typeof sink === 'string' || sink instanceof URL) {
    await writeFile(sink, bytes);
    return;
  }
  if (typeof sink.write === 'function') {
    const isNodeStream = typeof sink.once === 'function' && typeof sink.emit === 'function';
    if (isNodeStream) {
      await new Promise<void>((resolve, reject) => {
        sink.write(bytes, (error) => (error ? reject(error) : resolve()));
      });
    } else {
      const result = sink.write(bytes);
      if (result && typeof result.then === 'function') {
        await result;
      }
    }
    return;
  }
  throw new TypeError(
    `unsupported data sink (${sink === null ? 'null' : typeof sink}); `
      + 'expected a path, writable stream, or DataSink',
  );
}

/**
 * Normalizes a WorkbookRef / name string (or `{ name, folder, storageName }`)
 * to its parts.
 * @param {*} ref
 * @returns {{name: string, folder: string, storageName: string}}
 */
export function splitWorkbookRef(ref) {
  if (ref instanceof WorkbookRef) {
    return { name: ref.name, folder: ref.folder || '', storageName: ref.storageName || '' };
  }
  if (typeof ref === 'string') {
    return { name: ref, folder: '', storageName: '' };
  }
  if (ref && typeof ref === 'object' && typeof ref.name === 'string') {
    return {
      name: ref.name,
      folder: ref.folder || '',
      storageName: ref.storageName || '',
    };
  }
  throw new TypeError('workbook must be a WorkbookRef or a file name');
}

/**
 * Expands a workbook location into request options.
 * @param {string} folder
 * @param {string} storageName
 * @returns {Array<(request: Object) => void>}
 */
export function workbookParams(folder, storageName) {
  const options = [];
  if (folder) {
    options.push(commonParameter('folder', folder));
  }
  if (storageName) {
    options.push(commonParameter('storageName', storageName));
  }
  return options;
}
