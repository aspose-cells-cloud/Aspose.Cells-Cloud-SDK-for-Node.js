// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorkbookNameValueRequest - GET /v3.0/cells/{name}/names/{nameName}/value
 */
export interface GetWorkbookNameValueRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorkbookNameValueRequest extends RequestOption {
  name: string;
  nameName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, nameName: string, opts: GetWorkbookNameValueRequestOptions = {}) {
    super();
    this.name = name;
    this.nameName = nameName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.nameName === undefined || this.nameName === null) {
      missing.push('nameName');
    }
    if (missing.length > 0) {
      throw new Error('GetWorkbookNameValueRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/names/{nameName}/value';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{nameName}', encodeURIComponent(String(this.nameName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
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
