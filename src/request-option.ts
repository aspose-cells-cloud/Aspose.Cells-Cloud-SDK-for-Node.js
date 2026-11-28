// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="request-option.ts">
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
 * Base class for every API request (the interface analog of the Go SDK's
 * `RequestOption`). Generated request subclasses override the `getXxx()`
 * methods; the defaults here return safe values for the members that are
 * genuinely optional (query parameters, headers, JSON body, multipart form).
 *
 * `getMethod()` and `getPath()` throw because they are always
 * operation-specific.
 */

/**
 * Converts a request body value into its plain JSON representation: model
 * instances go through their `toJSON()`, arrays element-wise, dates become
 * ISO strings, everything else passes through untouched.
 * @param {*} value
 * @returns {*}
 */
export function toJSONValue(value: any): any {
  if (value === null || value === undefined) {
    return null;
  }
  if (Array.isArray(value)) {
    return value.map(toJSONValue);
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value.toJSON === 'function') {
    return value.toJSON();
  }
  return value;
}

class RequestOption {
  extraQueryParameters: Record<string, string> = {};

  constructor() {
    /**
     * Extra query parameters folded into {@link getQueryParameters}, managed
     * via {@link addQueryParameter} / {@link addQueryParameters}.
     * @type {Object<string, string>}
     */
  }

  /**
   * Checks that every required parameter is present. Called by
   * {@link CellsCloudClient#do} before the request goes out.
   * @returns {boolean} true when valid.
   * @throws {Error} when a required parameter is missing.
   */
  validate(): boolean {
    return true;
  }

  /**
   * Adds one extra query parameter.
   * @param {string} key
   * @param {*} value
   */
  addQueryParameter(key: string, value: any): void {
    this.extraQueryParameters[key] = String(value);
  }

  /**
   * Adds several extra query parameters at once.
   * @param {Object<string, *>} params
   */
  addQueryParameters(params: Record<string, any> = {}): void {
    for (const [key, value] of Object.entries(params || {})) {
      this.addQueryParameter(key, value);
    }
  }

  /**
   * @returns {string} HTTP verb ('GET', 'POST', 'PUT', 'DELETE').
   */
  getMethod(): string {
    throw new Error('Not implemented: getMethod()');
  }

  /**
   * @returns {string} URL path with `{param}` placeholders substituted.
   */
  getPath(): string {
    throw new Error('Not implemented: getPath()');
  }

  /**
   * @returns {Object<string, *>} query-string parameters (present ones only).
   */
  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  /**
   * @returns {Object<string, string>} request headers.
   */
  getHeaderParameters(): Record<string, string> {
    return {};
  }

  /**
   * @returns {any|null} JSON body, or `null` when there is none.
   */
  getJsonBody(): unknown {
    return null;
  }

  /**
   * @returns {Object<string, *>|null} multipart form fields, or `null`.
   */
  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}

export default RequestOption;
