// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutVerticalPageBreakRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/verticalpagebreaks
 */
export interface PutVerticalPageBreakRequestOptions {
  /** Cell name */
  cellname?: string;
  /** Column index, zero based. */
  column?: number;
  /** End row index, zero based. */
  endRow?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** Row index, zero based. */
  row?: number;
  /** Start row index, zero based. */
  startRow?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutVerticalPageBreakRequest extends RequestOption {
  name: string;
  sheetName: string;
  cellname?: string;
  column?: number;
  endRow?: number;
  folder?: string;
  row?: number;
  startRow?: number;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: PutVerticalPageBreakRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.cellname = opts.cellname;
    this.column = opts.column;
    this.endRow = opts.endRow;
    this.folder = opts.folder;
    this.row = opts.row;
    this.startRow = opts.startRow;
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
      throw new Error('PutVerticalPageBreakRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/verticalpagebreaks';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.cellname !== undefined && this.cellname !== null && this.cellname !== '') {
      query['cellname'] = String(this.cellname);
    }
    if (this.column !== undefined && this.column !== null) {
      query['column'] = String(this.column);
    }
    if (this.row !== undefined && this.row !== null) {
      query['row'] = String(this.row);
    }
    if (this.startRow !== undefined && this.startRow !== null) {
      query['startRow'] = String(this.startRow);
    }
    if (this.endRow !== undefined && this.endRow !== null) {
      query['endRow'] = String(this.endRow);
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
