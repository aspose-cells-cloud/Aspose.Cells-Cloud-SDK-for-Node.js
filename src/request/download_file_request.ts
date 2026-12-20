// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DownloadFileRequest - GET /v4.0/cells/storage/file/{path}
 */
export interface DownloadFileRequestOptions {
  /** Storage name */
  storageName?: string;
  /** File version ID to download */
  versionId?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DownloadFileRequest extends RequestOption {
  path: string;
  storageName?: string;
  versionId?: string;

  constructor(path: string, opts: DownloadFileRequestOptions = {}) {
    super();
    this.path = path;
    this.storageName = opts.storageName;
    this.versionId = opts.versionId;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.path === undefined || this.path === null) {
      missing.push('path');
    }
    if (missing.length > 0) {
      throw new Error('DownloadFileRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v4.0/cells/storage/file/{path}';
    path = path.replace('{path}', encodeURIComponent(String(this.path ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.versionId !== undefined && this.versionId !== null && this.versionId !== '') {
      query['versionId'] = String(this.versionId);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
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
