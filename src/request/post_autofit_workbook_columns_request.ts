// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostAutofitWorkbookColumnsRequest - POST /v3.0/cells/{name}/autofitcolumns
 */
export interface PostAutofitWorkbookColumnsRequestOptions {
  /** The end column index. */
  endColumn?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** The start column index. */
  startColumn?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostAutofitWorkbookColumnsRequest extends RequestOption {
  name: string;
  endColumn?: number;
  folder?: string;
  startColumn?: number;
  storageName?: string;

  constructor(name: string, opts: PostAutofitWorkbookColumnsRequestOptions = {}) {
    super();
    this.name = name;
    this.endColumn = opts.endColumn;
    this.folder = opts.folder;
    this.startColumn = opts.startColumn;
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
    if (missing.length > 0) {
      throw new Error('PostAutofitWorkbookColumnsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/autofitcolumns';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.startColumn !== undefined && this.startColumn !== null) {
      query['startColumn'] = String(this.startColumn);
    }
    if (this.endColumn !== undefined && this.endColumn !== null) {
      query['endColumn'] = String(this.endColumn);
    }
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
