// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * StorageExistsRequest - GET /v4.0/cells/storage/{storageName}/exist
 */
export interface StorageExistsRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class StorageExistsRequest extends RequestOption {
  storageName: string;

  constructor(storageName: string, opts: StorageExistsRequestOptions = {}) {
    super();
    this.storageName = storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.storageName === undefined || this.storageName === null) {
      missing.push('storageName');
    }
    if (missing.length > 0) {
      throw new Error('StorageExistsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v4.0/cells/storage/{storageName}/exist';
    path = path.replace('{storageName}', encodeURIComponent(String(this.storageName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
