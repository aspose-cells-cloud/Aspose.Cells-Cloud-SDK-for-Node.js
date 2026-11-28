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
 * Data sources and sinks used by the convenience facade packages.
 *
 * A {@link DataSource} yields spreadsheet bytes; a {@link DataSink} accepts
 * them. The facades also accept native values directly (a file path, a
 * Buffer/Blob/File, a Node readable stream for sources; a path, a collector,
 * or a writable stream for sinks) and normalize them in `sdkutil`.
 */

import { readFile, writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

import SDKError from '../sdk-error.js';

/** A readable source of spreadsheet bytes. */
export class DataSource {
  /**
   * @returns {Promise<Buffer>}
   */
  async read(): Promise<Buffer> {
    throw new Error('DataSource.read() is not implemented');
  }
}

/** A writable destination for spreadsheet bytes. */
export class DataSink {
  /**
   * @param {Buffer} data
   * @returns {Promise<void>}
   */
  async write(data: Buffer): Promise<void> { // eslint-disable-line no-unused-vars
    throw new Error('DataSink.write() is not implemented');
  }
}

/** Reads a spreadsheet from a local file path. */
export class FilePathSource extends DataSource {
  declare path: string | URL;
  /** @param {string|URL} path */
  constructor(path) {
    super();
    Object.defineProperty(this, 'path', { value: path, enumerable: true });
  }

  async read(): Promise<Buffer> {
    return readFile(this.path);
  }
}

/** Reads a spreadsheet from in-memory bytes. */
export class BytesSource extends DataSource {
  declare data: Buffer;
  /** @param {Buffer|Uint8Array|ArrayBuffer} data */
  constructor(data) {
    super();
    Object.defineProperty(this, 'data', { value: Buffer.from(data), enumerable: true });
  }

  async read(): Promise<Buffer> {
    return this.data;
  }
}

/**
 * Reads a spreadsheet from a caller-owned readable stream or file-like.
 *
 * The caller keeps ownership: the stream is read to the end but never closed.
 */
export class ReaderSource extends DataSource {
  declare reader: any;
  /** @param {*} reader */
  constructor(reader) {
    super();
    Object.defineProperty(this, 'reader', { value: reader, enumerable: true });
  }

  async read(): Promise<Buffer> {
    const reader = this.reader;
    if (reader && typeof reader[Symbol.asyncIterator] === 'function') {
      const chunks = [];
      for await (const chunk of reader) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      return Buffer.concat(chunks);
    }
    const data = await reader.read();
    return Buffer.isBuffer(data) ? data : Buffer.from(data);
  }
}

/** Writes the result to a local file path. */
export class FilePathSink extends DataSink {
  declare path: string | URL;
  /** @param {string|URL} path */
  constructor(path) {
    super();
    Object.defineProperty(this, 'path', { value: path, enumerable: true });
  }

  async write(data: Buffer): Promise<void> {
    await writeFile(this.path, data);
  }
}

/** Collects the result in memory. */
export class BytesSink extends DataSink {
  declare _chunks: Buffer[];
  constructor() {
    super();
    /** @type {Buffer[]} */
    this._chunks = [];
  }

  async write(data: Buffer): Promise<void> {
    this._chunks.push(Buffer.isBuffer(data) ? data : Buffer.from(data));
  }

  /** @returns {Buffer} the collected bytes. */
  get value() {
    return Buffer.concat(this._chunks);
  }

  /** @returns {Buffer} the collected bytes. */
  toBytes() {
    return this.value;
  }
}

/**
 * Writes the result to a caller-owned writable stream.
 *
 * The stream is written but not ended, so the caller controls its lifecycle.
 */
export class StreamSink extends DataSink {
  declare stream: any;
  /** @param {*} stream */
  constructor(stream) {
    super();
    Object.defineProperty(this, 'stream', { value: stream, enumerable: true });
  }

  async write(data: Buffer): Promise<void> {
    const stream = this.stream;
    if (typeof stream.write !== 'function') {
      throw new TypeError('stream sink must be writable');
    }
    await new Promise<void>((resolve, reject) => {
      stream.write(data, (error) => (error ? reject(error) : resolve()));
    });
  }
}

/**
 * Uploads the result with an HTTP PUT to a URL (e.g. a pre-signed storage
 * URL). A non-2xx response raises {@link SDKError}.
 */
export class UrlPathSink extends DataSink {
  declare url: string;
  declare contentType: string;
  declare fetchImpl: (url: string, init?: RequestInit) => Promise<Response>;
  declare timeout?: number;
  /**
   * @param {string} url
   * @param {Object} [options]
   * @param {string} [options.contentType]  Defaults to application/octet-stream.
   * @param {Function} [options.fetchImpl]  Fetch-like implementation.
   * @param {number} [options.timeout]  Abort timeout in milliseconds.
   */
  constructor(url: string, options: { contentType?: string; fetchImpl?: (url: string, init?: RequestInit) => Promise<Response>; timeout?: number } = {}) {
    super();
    Object.defineProperty(this, 'url', { value: url, enumerable: true });
    Object.defineProperty(this, 'contentType', {
      value: options.contentType || 'application/octet-stream',
      enumerable: true,
    });
    Object.defineProperty(this, 'fetchImpl', {
      value: options.fetchImpl || globalThis.fetch,
      enumerable: false,
    });
    Object.defineProperty(this, 'timeout', {
      value: options.timeout,
      enumerable: false,
    });
  }

  async write(data: Buffer): Promise<void> {
    const init: RequestInit = {
      method: 'PUT',
      headers: { 'Content-Type': this.contentType },
      body: data as any,
    };
    if (this.timeout) {
      init.signal = AbortSignal.timeout(this.timeout);
    }
    const response = await this.fetchImpl(this.url, init);
    if (!response.ok) {
      throw new SDKError(
        `Upload to URL failed with status code ${response.status}`,
        response.status,
      );
    }
  }
}

export default {
  DataSource,
  DataSink,
  FilePathSource,
  BytesSource,
  ReaderSource,
  FilePathSink,
  BytesSink,
  StreamSink,
  UrlPathSink,
};
