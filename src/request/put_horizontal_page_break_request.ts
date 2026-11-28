// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutHorizontalPageBreakRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/horizontalpagebreaks
 */
export interface PutHorizontalPageBreakRequestOptions {
  /** Cell name */
  cellname?: string;
  /** Column index, zero based. */
  column?: number;
  /** End column index, zero based. */
  endColumn?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** Row index, zero based. */
  row?: number;
  /** Start column index, zero based. */
  startColumn?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutHorizontalPageBreakRequest extends RequestOption {
  name: string;
  sheetName: string;
  cellname?: string;
  column?: number;
  endColumn?: number;
  folder?: string;
  row?: number;
  startColumn?: number;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: PutHorizontalPageBreakRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.cellname = opts.cellname;
    this.column = opts.column;
    this.endColumn = opts.endColumn;
    this.folder = opts.folder;
    this.row = opts.row;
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
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PutHorizontalPageBreakRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/horizontalpagebreaks';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.cellname !== undefined && this.cellname !== null && this.cellname !== '') {
      query['cellname'] = String(this.cellname);
    }
    if (this.row !== undefined && this.row !== null) {
      query['row'] = String(this.row);
    }
    if (this.column !== undefined && this.column !== null) {
      query['column'] = String(this.column);
    }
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
