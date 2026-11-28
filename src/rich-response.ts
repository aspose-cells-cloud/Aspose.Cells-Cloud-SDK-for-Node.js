// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="rich-response.ts">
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
 * Wraps an HTTP response: status code, headers and the raw body. The body is
 * kept both as a UTF-8 string (for JSON/text) and as bytes (for file
 * downloads).
 */
class RichResponse {
  statusCode: number;
  headers: Record<string, any>;
  body: string;
  private _bytes: Buffer;

  /**
   * @param {number} statusCode  HTTP status code.
   * @param {Object} headers  Response headers.
   * @param {Buffer|string} body  Raw response body.
   */
  constructor(statusCode: number, headers?: Record<string, any>, body?: Buffer | string | null) {
    /** @type {number} */
    this.statusCode = statusCode;
    /** @type {Object} */
    this.headers = headers || {};
    const bytes = Buffer.isBuffer(body) ? body : Buffer.from(String(body == null ? '' : body));
    /** @type {Buffer} */
    this._bytes = bytes;
    /** @type {string} */
    this.body = bytes.toString('utf8');
  }

  /**
   * Body as a UTF-8 string.
   * @returns {string}
   */
  toString(): string {
    return this.body;
  }

  /**
   * Body as a byte buffer (for binary/file responses).
   * @returns {Buffer}
   */
  toBytes(): Buffer {
    return this._bytes;
  }

  /**
   * Body parsed as JSON, or `null` when the body is empty.
   * @returns {any}
   */
  getJson(): any {
    if (!this.body || this.body.trim() === '') return null;
    return JSON.parse(this.body);
  }
}

export default RichResponse;
