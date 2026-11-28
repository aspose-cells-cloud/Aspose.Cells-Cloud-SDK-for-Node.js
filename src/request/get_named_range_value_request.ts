// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetNamedRangeValueRequest - GET /v3.0/cells/{name}/worksheets/ranges/{namerange}/value
 */
export interface GetNamedRangeValueRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetNamedRangeValueRequest extends RequestOption {
  name: string;
  namerange: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, namerange: string, opts: GetNamedRangeValueRequestOptions = {}) {
    super();
    this.name = name;
    this.namerange = namerange;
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
    if (this.namerange === undefined || this.namerange === null) {
      missing.push('namerange');
    }
    if (missing.length > 0) {
      throw new Error('GetNamedRangeValueRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/ranges/{namerange}/value';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{namerange}', encodeURIComponent(String(this.namerange ?? '')));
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
