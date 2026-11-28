// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="sdk-error.ts">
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
 * Error thrown for API and network failures. Unlike a plain `Error`, an
 * `SDKError` carries the HTTP status code and (when available) the server's
 * error code so callers can branch on `instanceof SDKError`.
 */
class SDKError extends Error {
  statusCode: number;
  code: string | null;

  /**
   * @param {string} message  Human-readable error message.
   * @param {number} [statusCode]  HTTP status code, or `0` for network errors.
   * @param {string} [code]  Server-provided error code (may be null).
   */
  constructor(message: string, statusCode = 0, code: string | null = null) {
    super(message);
    this.name = 'SDKError';
    /** @type {number} */
    this.statusCode = statusCode;
    /** @type {string|null} */
    this.code = code;
  }
}

export default SDKError;
