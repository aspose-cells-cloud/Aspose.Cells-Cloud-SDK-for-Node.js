// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="configuration.ts">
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
 * Runtime configuration for the Aspose.Cells Cloud SDK.
 *
 * Every configurable value lives here and is reachable from
 * {@link CellsCloudClient#configuration}. Credentials have no default; they are
 * supplied by the caller and reported at request time when missing.
 */
type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;

class Configuration {
  clientId?: string;
  clientSecret?: string;
  baseUrl: string;
  timeout: number;
  retries: number;
  httpClient?: FetchLike;
  headerParameters: Record<string, string>;

  /**
   * @param {Object} [config]
   * @param {string} [config.clientId]  Aspose Cloud client id.
   * @param {string} [config.clientSecret]  Aspose Cloud client secret.
   * @param {string} [config.baseUrl]  API base URL.
   * @param {number} [config.timeout]  Request timeout in milliseconds.
   * @param {number} [config.retries]  Number of automatic retries on
   *   transport-level failures (0 = none).
   * @param {Function} [config.httpClient]  A fetch-like function
   *   `(url, init) => Promise<Response>` to use for every HTTP call,
   *   including OAuth. Defaults to the global `fetch`.
   * @param {Object<string, string>} [config.headerParameters]  Default headers.
   */
  constructor(config: {
    clientId?: string;
    clientSecret?: string;
    baseUrl?: string;
    timeout?: number;
    retries?: number;
    httpClient?: FetchLike;
    headerParameters?: Record<string, string>;
  } = {}) {
    /** @type {string|undefined} */
    this.clientId = config.clientId;
    /** @type {string|undefined} */
    this.clientSecret = config.clientSecret;
    /** @type {string} */
    this.baseUrl = config.baseUrl || 'https://api.aspose.cloud';
    /** @type {number} */
    this.timeout = config.timeout || 30000;
    /** @type {number} */
    this.retries = config.retries || 0;
    /** @type {Object|undefined} */
    this.httpClient = config.httpClient;
    /** @type {Object<string, string>} */
    this.headerParameters = config.headerParameters || {};
  }

  /**
   * Adds or replaces a default header applied to every request.
   * @param {string} key
   * @param {string} value
   */
  addDefaultHeader(key, value) {
    this.headerParameters[key] = value;
  }
}

export default Configuration;
