// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DeleteWorksheetFreezePanesRequest - DELETE /v3.0/cells/{name}/worksheets/{sheetName}/freezepanes
 */
export interface DeleteWorksheetFreezePanesRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteWorksheetFreezePanesRequest extends RequestOption {
  column: number;
  freezedColumns: number;
  freezedRows: number;
  name: string;
  row: number;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(column: number, freezedColumns: number, freezedRows: number, name: string, row: number, sheetName: string, opts: DeleteWorksheetFreezePanesRequestOptions = {}) {
    super();
    this.column = column;
    this.freezedColumns = freezedColumns;
    this.freezedRows = freezedRows;
    this.name = name;
    this.row = row;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.column === undefined || this.column === null) {
      missing.push('column');
    }
    if (this.freezedColumns === undefined || this.freezedColumns === null) {
      missing.push('freezedColumns');
    }
    if (this.freezedRows === undefined || this.freezedRows === null) {
      missing.push('freezedRows');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.row === undefined || this.row === null) {
      missing.push('row');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('DeleteWorksheetFreezePanesRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/freezepanes';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['row'] = String(this.row ?? '');
    query['column'] = String(this.column ?? '');
    query['freezedRows'] = String(this.freezedRows ?? '');
    query['freezedColumns'] = String(this.freezedColumns ?? '');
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
