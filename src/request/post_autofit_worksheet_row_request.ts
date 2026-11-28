// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostAutofitWorksheetRowRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/autofitrow
 */
export interface PostAutofitWorksheetRowRequestOptions {
  /** The first column index. */
  firstColumn?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** The last column index. */
  lastColumn?: number;
  rowCount?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostAutofitWorksheetRowRequest extends RequestOption {
  name: string;
  rowIndex: number;
  sheetName: string;
  firstColumn?: number;
  folder?: string;
  lastColumn?: number;
  rowCount?: number;
  storageName?: string;

  constructor(name: string, rowIndex: number, sheetName: string, opts: PostAutofitWorksheetRowRequestOptions = {}) {
    super();
    this.name = name;
    this.rowIndex = rowIndex;
    this.sheetName = sheetName;
    this.firstColumn = opts.firstColumn;
    this.folder = opts.folder;
    this.lastColumn = opts.lastColumn;
    this.rowCount = opts.rowCount;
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
    if (this.rowIndex === undefined || this.rowIndex === null) {
      missing.push('rowIndex');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostAutofitWorksheetRowRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/autofitrow';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['rowIndex'] = String(this.rowIndex ?? '');
    if (this.firstColumn !== undefined && this.firstColumn !== null) {
      query['firstColumn'] = String(this.firstColumn);
    }
    if (this.lastColumn !== undefined && this.lastColumn !== null) {
      query['lastColumn'] = String(this.lastColumn);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.rowCount !== undefined && this.rowCount !== null) {
      query['rowCount'] = String(this.rowCount);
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
