// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DeleteHorizontalPageBreaksRequest - DELETE /v3.0/cells/{name}/worksheets/{sheetName}/horizontalpagebreaks
 */
export interface DeleteHorizontalPageBreaksRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Row index, zero based. */
  row?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteHorizontalPageBreaksRequest extends RequestOption {
  name: string;
  sheetName: string;
  folder?: string;
  row?: number;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: DeleteHorizontalPageBreaksRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.row = opts.row;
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
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('DeleteHorizontalPageBreaksRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/horizontalpagebreaks';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.row !== undefined && this.row !== null) {
      query['row'] = String(this.row);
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
