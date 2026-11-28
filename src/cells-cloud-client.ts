// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="cells-cloud-client.ts">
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

import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

import Configuration from './configuration.js';
import RequestOption from './request-option.js';
import RichResponse from './rich-response.js';
import SDKError from './sdk-error.js';

/**
 * Aspose.Cells Cloud API client. Authenticates via OAuth2 client-credentials
 * and executes {@link RequestOption} instances.
 *
 * Transport is the global `fetch` API (Node.js 18+), so the SDK has zero
 * runtime dependencies. A custom fetch-like function `(url, init) =>
 * Promise<Response>` can be injected for testing or advanced use.
 */
type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;

class CellsCloudClient {
  configuration: Configuration;
  private _token: string | null;
  private _tokenExpiresAt: number;
  private _tokenPromise: Promise<string> | null;
  private _fetch: FetchLike;

  /**
   * @param {string|Configuration} clientIdOrConfig  Client id, or a ready-made
   *   {@link Configuration}.
   * @param {string} [clientSecret]  Client secret (ignored when a Configuration
   *   is passed first).
   * @param {string} [baseUrl]  API base URL (defaults to
   *   `https://api.aspose.cloud`).
   * @param {Function} [httpClient]  Fetch-like function used for every HTTP
   *   call, including OAuth. Defaults to the Configuration's `httpClient`
   *   when given, else the global `fetch`.
   */
  constructor(clientIdOrConfig: string | Configuration, clientSecret?: string, baseUrl?: string, httpClient?: FetchLike) {
    if (clientIdOrConfig instanceof Configuration) {
      this.configuration = clientIdOrConfig;
    } else {
      this.configuration = new Configuration({
        clientId: clientIdOrConfig,
        clientSecret,
        baseUrl: baseUrl || 'https://api.aspose.cloud',
      });
    }
    /** @type {string|null} */
    this._token = null;
    /** @type {number} */
    this._tokenExpiresAt = 0;
    /** @type {Promise<string>|null} */
    this._tokenPromise = null;
    this._fetch = httpClient || this.configuration.httpClient || fetch;
  }

  /**
   * Obtains an OAuth2 access token using the client-credentials grant.
   * @param {AbortSignal} [signal]  Abort signal passed to the underlying HTTP call.
   * @returns {Promise<string>} the access token.
   */
  async requestOauthToken(signal) {
    const { clientId, clientSecret, baseUrl } = this.configuration;
    if (!clientId || !clientSecret) {
      throw new SDKError('clientId and clientSecret are required to request an OAuth token', 0);
    }
    const form = new URLSearchParams();
    form.append('grant_type', 'client_credentials');
    form.append('client_id', clientId);
    form.append('client_secret', clientSecret);
    try {
      const res = await this._requestWithRetry({
        method: 'POST',
        url: `${baseUrl}/connect/token`,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: form,
        signal,
      });
      const data = JSON.parse(res.data.toString('utf8'));
      this._token = data.access_token || data.AccessToken;
      const expiresIn = Number(data.expires_in || data.ExpiresIn || 3600);
      // Refresh a minute early to avoid racing an expiring token.
      this._tokenExpiresAt = Date.now() + expiresIn * 1000 - 60 * 1000;
      return this._token;
    } catch (e) {
      throw this._toSDKError(e);
    }
  }

  /**
   * Returns a cached token, refreshing it when absent or expired.
   *
   * Concurrent callers share one in-flight refresh: the first refresh sets
   * `_tokenPromise` and the rest await the same promise, so a burst of requests
   * cannot hammer `/connect/token` or race each other's token state.
   * @param {AbortSignal} [signal]  Abort signal for the refresh (and its retries).
   * @returns {Promise<string>}
   * @private
   */
  _ensureToken(signal) {
    if (this._token && Date.now() < this._tokenExpiresAt) {
      return Promise.resolve(this._token);
    }
    if (!this._tokenPromise) {
      this._tokenPromise = this.requestOauthToken(signal)
        .then((token) => {
          this._tokenPromise = null;
          return token;
        })
        .catch((e) => {
          this._tokenPromise = null;
          throw e;
        });
    }
    return this._tokenPromise;
  }

  /**
   * Executes a single request.
   * @param {import('./request-option.js').default} request
   * @param {Object} [options]
   * @param {AbortSignal} [options.signal]  Abort signal that cancels the call
   *   (and any in-flight retry backoff) before the response arrives.
   * @returns {Promise<RichResponse>}
   */
  async do(request: RequestOption, options: { signal?: AbortSignal } = {}): Promise<RichResponse> {
    if (typeof request.validate === 'function') {
      request.validate();
    }
    const method = request.getMethod();
    const url = this._buildUrl(
      this.configuration.baseUrl + request.getPath(),
      request.getQueryParameters(),
    );
    const headers: Record<string, string> = {
      ...this.configuration.headerParameters,
      ...request.getHeaderParameters(),
    };

    let body = null;
    const multipart = request.getMultipartForm();
    const jsonBody = request.getJsonBody();

    if (multipart) {
      body = this._buildFormData(multipart);
      // Let fetch/FormData set the correct multipart boundary.
      delete headers['Content-Type'];
    } else if (jsonBody !== null && jsonBody !== undefined) {
      const bodyValue = jsonBody as any;
      const plain =
        bodyValue && typeof bodyValue.toJSON === 'function' ? bodyValue.toJSON() : bodyValue;
      body = JSON.stringify(plain);
    }

    try {
      headers.Authorization = `Bearer ${await this._ensureToken(options.signal)}`;
      const res = await this._requestWithRetry({
        method,
        url,
        headers,
        body,
        signal: options.signal,
      });
      return new RichResponse(res.status, res.headers, res.data);
    } catch (e) {
      throw this._toSDKError(e);
    }
  }

  /**
   * Executes several requests and returns their responses in order.
   * @param {Array<import('./request-option.js').default>} requests
   * @param {Object} [options]  Per-call options (see {@link do}).
   * @returns {Promise<RichResponse[]>}
   */
  async doBatch(requests: RequestOption[], options: { signal?: AbortSignal } = {}): Promise<RichResponse[]> {
    const results = [];
    for (const request of requests) {
      results.push(await this.do(request, options));
    }
    return results;
  }

  /**
   * Uploads a file to cloud storage.
   * @param {string} path  Remote path (e.g. `TestData/In/Book1.xlsx`).
   * @param {string|Blob|File|Buffer|Uint8Array|ArrayBuffer|{value, filename}} file
   *   Local file path, File/Blob, Buffer/typed array, or a
   *   `{ value, filename }` descriptor (see {@link _toBlob}).
   * @param {string} [storage]  Storage name.
   * @param {Object} [options]
   * @param {AbortSignal} [options.signal]  Abort signal for the call.
   * @returns {Promise<RichResponse>}
   */
  async uploadFile(path: string, file: any, storage?: string, options: { signal?: AbortSignal } = {}): Promise<RichResponse> {
    const url = this._buildUrl(
      this.configuration.baseUrl + '/v4.0/cells/storage/file/' + encodeURIComponent(path),
      storage ? { storageName: storage } : {},
    );
    const headers: Record<string, string> = { ...this.configuration.headerParameters };

    const form = new FormData();
    const { blob, filename } = this._toBlob(file, basename(path) || 'UploadFiles');
    form.append('UploadFiles', blob, filename);

    try {
      headers.Authorization = `Bearer ${await this._ensureToken(options.signal)}`;
      const res = await this._requestWithRetry({
        method: 'PUT',
        url,
        headers,
        body: form,
        signal: options.signal,
      });
      return new RichResponse(res.status, res.headers, res.data);
    } catch (e) {
      throw this._toSDKError(e);
    }
  }

  /**
   * Downloads a file from cloud storage to memory.
   * @param {string} path  Remote path.
   * @param {string} [storage]  Storage name.
   * @param {Object} [options]
   * @param {AbortSignal} [options.signal]  Abort signal for the call.
   * @returns {Promise<RichResponse>} response whose `toBytes()` holds the file.
   */
  async downloadFile(path: string, storage?: string, options: { signal?: AbortSignal } = {}): Promise<RichResponse> {
    const url = this._buildUrl(
      this.configuration.baseUrl + '/v4.0/cells/storage/file/' + encodeURIComponent(path),
      storage ? { storageName: storage } : {},
    );
    const headers: Record<string, string> = { ...this.configuration.headerParameters };
    try {
      headers.Authorization = `Bearer ${await this._ensureToken(options.signal)}`;
      const res = await this._requestWithRetry({
        method: 'GET',
        url,
        headers,
        signal: options.signal,
      });
      return new RichResponse(res.status, res.headers, res.data);
    } catch (e) {
      throw this._toSDKError(e);
    }
  }

  /**
   * Appends `{ key: value }` pairs as a query string.
   * @param {string} url
   * @param {Object<string, *>} [query]
   * @returns {string}
   * @private
   */
  _buildUrl(url, query) {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(query || {})) {
      if (value !== undefined && value !== null) {
        search.append(key, String(value));
      }
    }
    const qs = search.toString();
    if (!qs) {
      return url;
    }
    return url + (url.includes('?') ? '&' : '?') + qs;
  }

  /**
   * Normalizes one multipart field value into a `{ blob, filename }` pair.
   *
   * Accepted inputs for a file field:
   * - `string` local file path on disk (existing behavior).
   * - `File` / `Blob` — used directly; `File` supplies its own `name`, a plain
   *   `Blob` falls back to the field name.
   * - `Buffer` / `Uint8Array` / `ArrayBuffer` — raw bytes; the filename falls
   *   back to the field name.
   * - `{ value, filename }` — any of the above plus an explicit filename
   *   (required when uploading in-memory bytes under a meaningful name).
   *
   * @param {*} value
   * @param {string} field  Form field name (fallback filename).
   * @returns {{ blob: Blob, filename: string }}
   * @private
   */
  _toBlob(value: any, field: string): { blob: Blob; filename: string } {
    if (
      value !== null &&
      typeof value === 'object' &&
      !(value instanceof Blob) &&
      !(value instanceof ArrayBuffer) &&
      !ArrayBuffer.isView(value) &&
      'value' in value
    ) {
      const inner = this._toBlob(value.value, field);
      return {
        blob: inner.blob,
        filename: typeof value.filename === 'string' ? value.filename : inner.filename,
      };
    }
    if (typeof value === 'string') {
      return { blob: new Blob([readFileSync(value) as any]), filename: basename(value) };
    }
    if (value instanceof Blob) {
      // File (Node 20+) is also a Blob and carries a `name`.
      return { blob: value, filename: (value as File).name || field };
    }
    if (Buffer.isBuffer(value)) {
      return { blob: new Blob([value as any]), filename: field };
    }
    if (value instanceof ArrayBuffer || ArrayBuffer.isView(value)) {
      return { blob: new Blob([value as any]), filename: field };
    }
    throw new SDKError(
      `Unsupported multipart value for field "${field}". Use a file path ` +
        'string, a File/Blob, a Buffer/typed array, or { value, filename }.',
    );
  }

  /**
   * Builds a multipart FormData from `{ field: value }` entries. Each value may
   * be a local path, a File/Blob, a Buffer/typed array, or a
   * `{ value, filename }` descriptor (see {@link _toBlob}).
   * @param {Object<string, *>} fields
   * @returns {FormData}
   * @private
   */
  _buildFormData(fields) {
    const form = new FormData();
    for (const [field, value] of Object.entries(fields)) {
      const { blob, filename } = this._toBlob(value, field);
      form.append(field, blob, filename);
    }
    return form;
  }

  /**
   * Executes an HTTP call, retrying transient failures up to
   * `configuration.retries` times with exponential backoff.
   *
   * Only genuine execution failures are retried — network/transport errors that
   * never produced an HTTP response. A response with an error status is a
   * server decision and is surfaced immediately as an {@link SDKError}. The
   * backoff sleep is interruptible: when the caller's signal fires, the wait
   * aborts and the pending attempt is cancelled.
   * @param {Object} request  `{ method, url, headers, body, signal }`.
   * @returns {Promise<{status: number, headers: Object, data: Buffer}>}
   * @private
   */
  async _requestWithRetry(request: any): Promise<any> {
    if (request.signal && request.signal.aborted) {
      throw new SDKError('Operation aborted', 0);
    }
    const retries = Number.isInteger(this.configuration.retries)
      ? this.configuration.retries
      : 0;
    let attempt = 0;
    // eslint-disable-next-line no-constant-condition
    while (true) {
      try {
        return await this._performRequest(request);
      } catch (e) {
        if (attempt >= retries || !this._isRetryable(e)) {
          throw e;
        }
        const backoffMs = Math.min(100 * 2 ** attempt, 2000);
        await this._sleep(backoffMs, request.signal);
        attempt += 1;
      }
    }
  }

  /**
   * Performs one fetch call, applying the configured timeout, buffering the
   * response body and turning non-2xx statuses into {@link SDKError}s.
   * @param {Object} request  `{ method, url, headers, body, signal }`.
   * @returns {Promise<{status: number, headers: Object, data: Buffer}>}
   * @private
   */
  async _performRequest({ method, url, headers, body, signal }) {
    const signals = [];
    if (signal) {
      signals.push(signal);
    }
    if (this.configuration.timeout) {
      signals.push(AbortSignal.timeout(this.configuration.timeout));
    }
    let res;
    try {
      res = await this._fetch(url, {
        method,
        headers,
        body,
        signal: signals.length > 0 ? AbortSignal.any(signals) : undefined,
      });
    } catch (e) {
      if (e && e.name === 'TimeoutError') {
        throw new SDKError(`Request timed out after ${this.configuration.timeout} ms`, 0);
      }
      throw e;
    }
    const data = Buffer.from(await res.arrayBuffer());
    const responseHeaders = {};
    if (res.headers && typeof res.headers.forEach === 'function') {
      res.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });
    } else if (res.headers && typeof res.headers === 'object') {
      Object.assign(responseHeaders, res.headers);
    }
    if (!res.ok) {
      throw this._errorFromResponse(res.status, data);
    }
    return { status: res.status, headers: responseHeaders, data };
  }

  /**
   * Builds an {@link SDKError} from a non-2xx response, reusing the server's
   * error description and code when the body carries them.
   * @param {number} status
   * @param {Buffer} data
   * @returns {SDKError}
   * @private
   */
  _errorFromResponse(status, data) {
    const text = data ? data.toString('utf8') : '';
    let message = `Request failed with status code ${status}`;
    let code = null;
    try {
      const parsed = JSON.parse(text);
      // The Cells Cloud API uses PascalCase ({"Error": {"Code", "Message",
      // "Description"}}); older gateways used lowercase.
      const err = parsed && (parsed.Error || parsed.error);
      if (err) {
        // Message is the operation-specific detail; Description is the
        // generic "Operation Failed." fallback.
        message = err.Message || err.message
          || err.Description || err.description || message;
        code = err.Code || err.code || null;
      } else if (parsed && (parsed.Message || parsed.message)) {
        message = parsed.Message || parsed.message;
      }
    } catch {
      /* non-JSON error body: keep the generic message */
    }
    if (message === `Request failed with status code ${status}` && text) {
      message += `: ${text.slice(0, 500)}`;
    }
    return new SDKError(message, status, code);
  }

  /**
   * True only for transport-level failures (no HTTP response received), e.g.
   * DNS resolution, connection reset, or timeouts. An HTTP error response is
   * not retryable, and neither is a caller-initiated abort.
   * @param {Error} e
   * @returns {boolean}
   * @private
   */
  _isRetryable(e) {
    if (e instanceof SDKError) {
      return false;
    }
    return !(e && e.name === 'AbortError');
  }

  /**
   * Sleeps, aborting early when the signal fires.
   * @param {number} ms
   * @param {AbortSignal} [signal]
   * @returns {Promise<void>}
   * @private
   */
  _sleep(ms: number, signal?: AbortSignal): Promise<void> {
    if (!signal) {
      return new Promise<void>((resolve) => setTimeout(resolve, ms));
    }
    return new Promise<void>((resolve, reject) => {
      if (signal.aborted) {
        reject(new SDKError('Operation aborted', 0));
        return;
      }
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      const onAbort = () => {
        clearTimeout(timer);
        reject(new SDKError('Operation aborted', 0));
      };
      signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  /**
   * Converts a network/abort error into an {@link SDKError}. Errors that
   * already are SDKErrors pass through unchanged.
   * @param {Error} e
   * @returns {SDKError}
   * @private
   */
  _toSDKError(e) {
    if (e instanceof SDKError) {
      return e;
    }
    if (e && e.name === 'AbortError') {
      return new SDKError('Operation aborted', 0);
    }
    const message = e && e.message ? e.message : String(e);
    // undici hides the useful detail (ENOTFOUND/ECONNRESET/TLS) in `cause`;
    // surface it so a network outage is distinguishable from an SDK bug.
    const cause = e && e.cause;
    const detail = cause && (cause.code || cause.message);
    return new SDKError(detail ? `${message}: ${detail}` : message, 0);
  }
}

export default CellsCloudClient;
